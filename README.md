# Vote for HUSTAG 2025

This is a WeChat Mini-Program designed for a voting event. It allows users to vote for different departments and programs, with features like student ID validation and real-time vote submission. The results can be exported to an Excel file via a cloud function.

## ? Features

- ?? **WeChat Mini-Program Interface**: A user-friendly interface for voting.
- ?? **Student ID Validation**: A pop-up modal requires users to input their student ID before proceeding.
- ??? **Dynamic Voting Categories**: Users can select a department and a program to vote for from dropdown menus.
- ?? **Real-time Data Submission**: Votes are submitted to a cloud database in real-time.
- ?? **Cloud Functions**:
    - `excel`: A cloud function to aggregate voting data and export it as an `.xlsx` file to cloud storage.
    - `cloudFunction`: A basic cloud function to get user's `openid`, `appid`, and `unionid`.
- ?? **Custom Styling**: Custom WXSS for styling the UI components, including pop-ups, buttons, and dropdowns.
- ?? **Automatic Updates**: The mini-program checks for new versions and prompts the user to update.

## ??? Technologies Used

- **Frontend**: WeChat Mini-Program (WXML, WXSS, JavaScript)
- **Backend**: WeChat Cloud Development (Cloud Functions, Cloud Database, Cloud Storage)
- **Server-side Logic**: Node.js (`wx-server-sdk`)
- **Excel Export**: `node-xlsx` library

## ?? Project Structure

```
.
©À©¤©¤ cloudfunctions/
©¦   ©¸©¤©¤ excel/
©¦       ©À©¤©¤ index.js        # Cloud function for exporting data to Excel
©¦       ©¸©¤©¤ package.json
©À©¤©¤ miniprogram/
©¦   ©À©¤©¤ pages/
©¦   ©¦   ©À©¤©¤ home/           # Home page
©¦   ©¦   ©¸©¤©¤ vote/           # Voting page
©¦   ©À©¤©¤ app.js              # App logic
©¦   ©À©¤©¤ app.json            # App configuration
©¦   ©¸©¤©¤ app.wxss            # Global styles
©¸©¤©¤ project.config.json     # Project configuration
```

## ?? Getting Started

1.  Clone the repository.
2.  Open the project in WeChat DevTools.
3.  Replace the cloud environment ID in `app.js` and `cloudfunctions/excel/index.js` with your own.
4.  Deploy the cloud functions (`excel`, `cloudFunction`) to your WeChat Cloud Development environment.
5.  Run the mini-program.
