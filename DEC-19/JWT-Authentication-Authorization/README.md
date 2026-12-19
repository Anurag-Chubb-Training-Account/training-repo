Both Local Storage and Session Storage are browser storage mechanisms used to store data on the user's device.

They store data as key-value pairs and allow JavaScript to access that data.
1. Difference between Local Storage and Session Storage
Feature	Local Storage	Session Storage
Data lifetime	Until manually deleted	Until the browser tab is closed
Browser restart	Data remains	Data is removed when the tab's session ends
Storage scope	Shared by tabs of the same origin	Separate for each tab
Capacity	Usually around 5–10 MB	Usually around 5–10 MB
Access	JavaScript	JavaScript
2. Where exactly are these storage locations?
They are stored inside the web browser on the user's device, not in your Angular project folder and not automatically on your backend server.

For example, in Chrome:
consolelog.com.br


You can access them using these steps:
1. Open your Angular application in Chrome.
2. Press F12 to open Developer Tools.
3. Go to the Application tab.
4. On the left side, find Storage.
5. Expand Local Storage or Session Storage.
6. Select your application's URL.
You will see the stored keys and their corresponding values.
3. How to use them in Angular?
Local Storage
// Store data
localStorage.setItem('username', 'Anurag');

// Retrieve data
localStorage.getItem('username');

// Remove specific data
localStorage.removeItem('username');

// Remove all data
localStorage.clear();


Session Storage
// Store data
sessionStorage.setItem('username', 'Anurag');

// Retrieve data
sessionStorage.getItem('username');

// Remove specific data
sessionStorage.removeItem('username');

// Remove all data
sessionStorage.clear();


4. Example in your Authentication Service
You used:
localStorage.setItem('accessToken', response.accessToken);


This means:
1. After successful login, the API returns an access token.
2. You store that token in the browser's Local Storage.
3. Even if the user refreshes the page or closes and reopens the browser, the token remains.
4. Your Angular application can retrieve it using:
localStorage.getItem('accessToken');


If you had used sessionStorage instead, the token would not persist after that tab's session ends.