

import admin from "firebase-admin";


if (!admin.apps.length) {
	admin.initializeApp({
		credential: admin.credential.applicationDefault(),
		// Optionally set the database URL via env var, e.g. process.env.FIREBASE_DB_URL
		// databaseURL: process.env.FIREBASE_DB_URL || undefined,
	});
}

export const db = admin.firestore();
