import { Timestamp } from "firebase/firestore";

export interface Note {
    id?: string;
    title: string;
    content: string;
    userId: string;
    isPublic?: boolean;
    createdAt: Timestamp;
}
