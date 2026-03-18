import { useState, useEffect } from 'react';
import { 
  collection, 
  onSnapshot, 
  query, 
  orderBy, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  addDoc,
  runTransaction,
  where,
  getDocFromServer
} from 'firebase/firestore';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { db, auth } from '../firebase';
import { Poll, User, Vote } from '../types';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function useFirebase() {
  const [user, setUser] = useState<User | null>(null);
  const [polls, setPolls] = useState<Poll[]>([]);
  const [userVotes, setUserVotes] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          setUser(userDoc.data() as User);
        } else {
          const newUser: User = {
            uid: firebaseUser.uid,
            email: firebaseUser.email || '',
            displayName: firebaseUser.displayName || 'Anonymous',
            photoURL: firebaseUser.photoURL || '',
            role: firebaseUser.email === 'sakshikalaskar10@gmail.com' ? 'admin' : 'voter'
          };
          await setDoc(doc(db, 'users', firebaseUser.uid), newUser);
          setUser(newUser);
        }
      } else {
        setUser(null);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) {
      setPolls([]);
      setUserVotes([]);
      setLoading(false);
      return;
    }

    const pollsQuery = query(collection(db, 'polls'), orderBy('createdAt', 'desc'));
    const unsubscribePolls = onSnapshot(pollsQuery, (snapshot) => {
      const pollsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Poll));
      setPolls(pollsData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'polls');
    });

    const votesQuery = query(collection(db, 'votes'), where('userId', '==', user.uid));
    const unsubscribeVotes = onSnapshot(votesQuery, (snapshot) => {
      const votedPollIds = snapshot.docs.map(doc => (doc.data() as Vote).pollId);
      setUserVotes(votedPollIds);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'votes');
    });

    return () => {
      unsubscribePolls();
      unsubscribeVotes();
    };
  }, [user]);

  const login = async () => {
    setAuthLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const createPoll = async (data: { title: string; description: string; options: string[] }) => {
    if (!user || user.role !== 'admin') return;

    const pollData: Omit<Poll, 'id'> = {
      title: data.title,
      description: data.description,
      options: data.options.map((text, i) => ({ id: `opt_${i}`, text, votes: 0 })),
      createdAt: Date.now(),
      createdBy: user.uid,
      active: true,
      totalVotes: 0
    };

    try {
      await addDoc(collection(db, 'polls'), pollData);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'polls');
    }
  };

  const togglePoll = async (pollId: string, active: boolean) => {
    if (!user || user.role !== 'admin') return;
    try {
      await updateDoc(doc(db, 'polls', pollId), { active });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `polls/${pollId}`);
    }
  };

  const deletePoll = async (pollId: string) => {
    if (!user || user.role !== 'admin') return;
    try {
      await deleteDoc(doc(db, 'polls', pollId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `polls/${pollId}`);
    }
  };

  const vote = async (pollId: string, optionId: string) => {
    if (!user) return;

    const voteId = `${pollId}_${user.uid}`;
    const voteRef = doc(db, 'votes', voteId);
    const pollRef = doc(db, 'polls', pollId);

    try {
      await runTransaction(db, async (transaction) => {
        const voteDoc = await transaction.get(voteRef);
        if (voteDoc.exists()) {
          throw new Error('You have already voted in this poll.');
        }

        const pollDoc = await transaction.get(pollRef);
        if (!pollDoc.exists()) {
          throw new Error('Poll does not exist.');
        }

        const pollData = pollDoc.data() as Poll;
        if (!pollData.active) {
          throw new Error('Poll is closed.');
        }

        const updatedOptions = pollData.options.map(opt => {
          if (opt.id === optionId) {
            return { ...opt, votes: opt.votes + 1 };
          }
          return opt;
        });

        transaction.set(voteRef, {
          pollId,
          userId: user.uid,
          optionId,
          timestamp: Date.now()
        });

        transaction.update(pollRef, {
          options: updatedOptions,
          totalVotes: pollData.totalVotes + 1
        });
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `votes/${voteId}`);
    }
  };

  const testConnection = async () => {
    try {
      await getDocFromServer(doc(db, 'test', 'connection'));
    } catch (error) {
      if(error instanceof Error && error.message.includes('the client is offline')) {
        console.error("Please check your Firebase configuration. ");
      }
    }
  };

  return {
    user,
    polls,
    userVotes,
    loading,
    authLoading,
    login,
    logout,
    createPoll,
    togglePoll,
    deletePoll,
    vote,
    testConnection
  };
}
