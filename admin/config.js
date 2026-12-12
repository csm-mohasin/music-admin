// এই ফাইলটি GitHub Actions (admin-pages.yml) deploy এর সময় Secrets থেকে overwrite করে।
// লোকালি টেস্ট করতে নিচের মান বসান। (Firebase web config গোপন নয়; নিরাপত্তা Firestore Rules এ।)
export const CFG = {
  firebase: {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT",
    appId: "YOUR_APP_ID"
  },
  cloudinaryCloudName: "",
  cloudinaryUploadPreset: "",
  // push-notify-worker/ ডিপ্লয় করার পর তার URL — GitHub Secret NOTIFY_WORKER_URL থেকে deploy-এর সময় বসে
  notifyWorkerUrl: ""
};
