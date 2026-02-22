 import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
        import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged, setPersistence, browserSessionPersistence } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
        import { getFirestore, collection, onSnapshot, addDoc, query, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
        import { setLogLevel } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

        // Global Firebase variables provided by the environment
        const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
        const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {};
        const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

        let app, db, auth, userId;

        const postsContainer = document.getElementById('posts-container');
        const postForm = document.getElementById('post-form');
        const createPostBtn = document.getElementById('create-post-btn');
        const postModal = document.getElementById('post-modal');
        const closeModalBtn = document.getElementById('close-modal-btn');
        const statusMessage = document.getElementById('status-message');
        const currentUserIdDisplay = document.getElementById('current-user-id');
        const authStatusDisplay = document.getElementById('auth-status');

        // Utility to display status messages
        function showStatus(message, isError = false) {
            statusMessage.textContent = message;
            statusMessage.className = `text-sm p-3 rounded-lg ${isError ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`;
            statusMessage.style.display = 'block';
            setTimeout(() => {
                statusMessage.style.display = 'none';
            }, 3000);
        }

        // --- Authentication and Initialization ---

        async function initFirebase() {
            try {
                // Set Firestore log level for debugging
                setLogLevel('debug');

                app = initializeApp(firebaseConfig);
                db = getFirestore(app);
                auth = getAuth(app);

                // Set auth persistence
                await setPersistence(auth, browserSessionPersistence);

                // Listen for authentication state changes
                onAuthStateChanged(auth, (user) => {
                    if (user) {
                        userId = user.uid;
                        currentUserIdDisplay.textContent = userId;
                        authStatusDisplay.innerHTML = `<span class="text-green-500">
                            <svg class="w-4 h-4 inline-block mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
                        </span> Signed in.`;
                        setupRealtimeListener(db);
                    } else {
                        // User is signed out. Attempt sign-in.
                        authStatusDisplay.textContent = 'Authenticating...';
                        attemptSignIn();
                    }
                });

            } catch (error) {
                console.error("Firebase Initialization Error:", error);
                showStatus(`Failed to initialize Firebase: ${error.message}`, true);
            }
        }

        async function attemptSignIn() {
            try {
                if (initialAuthToken) {
                    await signInWithCustomToken(auth, initialAuthToken);
                    console.log("Signed in with custom token.");
                } else {
                    // Fallback to anonymous sign-in if token is unavailable
                    await signInAnonymously(auth);
                    console.warn("Signed in anonymously as __initial_auth_token was undefined.");
                }
            } catch (error) {
                console.error("Authentication Error:", error);
                showStatus(`Authentication failed: ${error.message}`, true);
            }
        }

        // --- Data Handling ---

        // Path: /artifacts/{appId}/public/data/blog_posts
        function getPostsCollectionRef(database) {
            return collection(database, `artifacts/${appId}/public/data/blog_posts`);
        }

        function setupRealtimeListener(database) {
            const postsRef = getPostsCollectionRef(database);
            const q = query(postsRef);

            // Set up real-time listener
            onSnapshot(q, (snapshot) => {
                const posts = [];
                snapshot.forEach((doc) => {
                    posts.push({ id: doc.id, ...doc.data() });
                });

                // Sort by timestamp descending (newest first)
                posts.sort((a, b) => (b.timestamp?.toMillis() || 0) - (a.timestamp?.toMillis() || 0));

                renderPosts(posts);
            }, (error) => {
                console.error("Error fetching documents:", error);
                showStatus(`Failed to fetch posts: ${error.message}`, true);
            });
        }


            async function savePost(event) {
            event.preventDefault();

            if (!db || !userId) {
                showStatus("Database not ready or user not authenticated.", true);
                return;
            }

            const title = document.getElementById('post-title').value.trim();
            const content = document.getElementById('post-content').value.trim();

            if (title.length < 5 || content.length < 10) {
                showStatus("Title must be at least 5 characters and content at least 10.", true);
                return;
            }

            try {
                const postsRef = getPostsCollectionRef(db);

                await addDoc(postsRef, {
                    title: title,
                    content: content,
                    authorId: userId,
                    authorName: `User-${userId.substring(0, 8)}`, // Simple placeholder name
                    timestamp: serverTimestamp() // Use Firestore server timestamp
                });

                // Clear form and close modal on success
                postForm.reset();
                postModal.classList.add('hidden');
                showStatus("Blog post published successfully!");

            } catch (error) {
                console.error("Error saving post:", error);
                showStatus(`Failed to publish post: ${error.message}`, true);
            }
        }

        // --- UI Rendering ---

        function renderPosts(posts) {
            postsContainer.innerHTML = ''; // Clear existing posts

            if (posts.length === 0) {
                postsContainer.innerHTML = `
                    <div class="p-6 bg-white rounded-xl shadow-md text-center text-gray-500 border border-dashed border-gray-300">
                        No posts found. Be the first one to publish an article!
                    </div>
                `;
                return;
            }
        }

            posts.forEach(post => {
                const date = post.timestamp ? new Date(post.timestamp.seconds * 1000).toLocaleString() : 'Just now';

                const postElement = document.createElement('article');
                postElement.className = 'p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 border-l-4 border-indigo-500';

                postElement.innerHTML = `
                    <h3 class="text-xl md:text-2xl font-bold text-gray-900 mb-2">${post.title}</h3>
                    <p class="text-sm text-gray-500 mb-4">
                        By <span class="font-medium text-indigo-600">${post.authorName}</span> on ${date}
                    </p>
                    <div class="text-gray-700 leading-relaxed max-h-24 overflow-hidden mb-4 post-content-preview">
                        ${post.content.split('\n').map(p => `<p>${p}</p>`).join('')}
                    </div>
                    <button class="read-more text-indigo-600 font-semibold text-sm hover:text-indigo-800 transition">Read More...</button>
                    <!-- Full Content (Hidden initially) -->
                    <div class="full-content hidden mt-4 border-t pt-4 text-gray-800 whitespace-pre-wrap">${post.content}</div>
                `;

                // Add event listener for Read More functionality
                const readMoreButton = postElement.querySelector('.read-more');
                const contentPreview = postElement.querySelector('.post-content-preview');
                const fullContent = postElement.querySelector('.full-content');

                readMoreButton.addEventListener('click', () => {
                    if (fullContent.classList.contains('hidden')) {
                        contentPreview.classList.add('hidden');
                        fullContent.classList.remove('hidden');
                        readMoreButton.textContent = 'Show Less';
                    } else {
                        contentPreview.classList.remove('hidden');
                        fullContent.classList.add('hidden');
                        readMoreButton.textContent = 'Read More...';
                    }
                });

                postsContainer.appendChild(postElement);
            });


        // --- Event Listeners and Setup ---

        document.addEventListener('DOMContentLoaded', () => {
            initFirebase();

            // Modal Controls
            createPostBtn.addEventListener('click', () => {
                if (userId) {
                    postModal.classList.remove('hidden');
                } else {
                    showStatus("Please wait for authentication to complete before creating a post.", true);
                }
            });

            closeModalBtn.addEventListener('click', () => {
                postModal.classList.add('hidden');
                postForm.reset();
            });

            // Close modal when clicking outside (on the overlay)
            postModal.addEventListener('click', (e) => {
                if (e.target === postModal) {
                    postModal.classList.add('hidden');
                    postForm.reset();
                }
            });

            // Form Submission
            postForm.addEventListener('submit', savePost);
        });