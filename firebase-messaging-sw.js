importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAUW_rh8i0ooozMA0r3ytT3OOLcxq4TKGk",
  authDomain: "my-school-gh.firebaseapp.com",
  projectId: "my-school-gh",
  storageBucket: "my-school-gh.firebasestorage.app",
  messagingSenderId: "55882318848",
  appId: "1:55882318848:web:4a547059980b98ac1544e5"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  const title = (payload.notification && payload.notification.title) || 'MySchool GH';
  const body = (payload.notification && payload.notification.body) || 'New notification';
  self.registration.showNotification(title, {
    body: body,
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    data: payload.data || {}
  });
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(clients.openWindow('./'));
});
