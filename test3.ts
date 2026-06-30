import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const app = initializeApp({ projectId: "giga-emblem-7tgzl" });
try {
  const db = (getFirestore as any)(app, "ai-studio-autoflexmaroc-985887cb-2f10-405e-b523-bbc49e0952c6");
  console.log("Success passing 2 args!");
} catch (e: any) {
  try {
    const db = (getFirestore as any)("ai-studio-autoflexmaroc-985887cb-2f10-405e-b523-bbc49e0952c6");
    console.log("Success passing 1 string arg!");
  } catch (err: any) {
    console.error(err);
  }
}
