import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

// Your web app's Firebase configuration
const firebaseConfig = {
	apiKey: 'AIzaSyADO5lB07J8bqOyreqpoLi1gSjsMS_6-qw',
	authDomain: 'todoproject-e4109.firebaseapp.com',
	databaseURL:
		'https://todoproject-e4109-default-rtdb.europe-west1.firebasedatabase.app',
	projectId: 'todoproject-e4109',
	storageBucket: 'todoproject-e4109.firebasestorage.app',
	messagingSenderId: '98906410534',
	appId: '1:98906410534:web:4e4f9933158907bd1fa0e7',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
