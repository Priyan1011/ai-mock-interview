import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

function initFirebaseAdmin() {
  const apps = getApps();
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;
  const hasConfig =
    typeof projectId === "string" &&
    projectId.length > 0 &&
    projectId !== "placeholder" &&
    typeof clientEmail === "string" &&
    clientEmail.length > 0 &&
    typeof privateKey === "string" &&
    privateKey.length > 10;

  if (!apps.length && hasConfig) {
    try {
      initializeApp({
        credential: cert({
          projectId,
          clientEmail,
          privateKey: privateKey.replace(/\\n/g, "\n"),
        }),
      });
    } catch {
      // Ignore init errors during build
    }
  }

  try {
    return {
      auth: getAuth(),
      db: getFirestore(),
    };
  } catch {
    // During build without Firebase config, return no-ops
    return {
      auth: {} as ReturnType<typeof getAuth>,
      db: {} as ReturnType<typeof getFirestore>,
    };
  }
}

export const { auth, db } = initFirebaseAdmin();
