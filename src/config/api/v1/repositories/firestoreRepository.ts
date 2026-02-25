import { db } from "../../../firebaseConfig";

export interface FirestoreRepository {
  // Creates a document, returns the created data with ID
  createDocument<T>(collectionName: string, data: T): Promise<T & { id: string }>

  // Gets all documents in a collection
  getAllDocuments<T>(collectionName: string): Promise<T[]>

  // Gets a document by ID, returns null if not found
  getDocumentById<T>(collectionName: string, id: string): Promise<T | null>

  // Updates a document, returns updated data
  updateDocument<T>(collectionName: string, id: string, data: Partial<T>): Promise<T>

  // Deletes a document
  deleteDocument(collectionName: string, id: string): Promise<void>
}

export const createDocument = async <T extends object>(collectionName: string, data: T): Promise<T & { id: string }> => {
    const docRef = await db.collection(collectionName).add(data);
    return { ...data, id: docRef.id };
};

export const getAllDocuments = async <T>(collectionName: string): Promise<T[]> => {
    const snapshot = await db.collection(collectionName).get();
    return snapshot.docs.map(doc => ({ ...(doc.data() as T), id: doc.id }));
};

export const getDocumentById = async <T>(collectionName:string, id: string): Promise<T | null> => {
    const doc = await db.collection(collectionName).doc(id).get();
    if (!doc.exists) {
        return null;
    }
    return { ...(doc.data() as T), id: doc.id };
};

export const updateDocument = async <T extends object>(collectionName: string, id: string, data: Partial<T>): Promise<T> => {
    await db.collection(collectionName).doc(id).update(data);
    const doc = await getDocumentById<T>(collectionName, id);
    if (!doc) {
        throw new Error("Document not found after update");
    }
    return doc;
};

export const deleteDocument = async (collectionName: string, id: string): Promise<void> => {
    await db.collection(collectionName).doc(id).delete();
};
