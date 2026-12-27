# Etsub’s Gena · የእጹብ ገና

## Using your tree on a phone

1. Open your site and tap the information icon. Choose **Owner access**, paste your private owner code and tap **Open inbox**.
2. Tap **Copy family invitation**. Send that link to the people you want to invite. Anyone with the link can use it. Keep the owner code private.
3. Guests choose **Wrap a gift**, pick the wrapping, write a note and seal it. They can switch between English and Amharic and tap Music to hear the soundtrack.
4. At midnight on January 7, 2027 in Addis Ababa, gifts close and the notes become available in your owner inbox. Reopen the inbox to see them.

The site removes the invitation from the address bar after opening it. To invite someone else, use the copy button in the inbox. On a shared device, use the information menu to leave the celebration.

## Editing the site without coding

Once the repository is connected to your existing Vercel project, use a branch for changes. Check the result before merging into main. Production credentials stay in Vercel. A preview without those credentials can show the welcome screen but cannot load real gifts.

Example request for a coding assistant

> Change only the welcome text in web/app.js, in English and Amharic. Keep the layout, access checks, private storage and January 7 opening time unchanged. Run npm test and npm run build, then show me the changes.

The icon is web/mark.svg. The page styles are in web/style.css. Never upload the owner file, invitation, .env files or gift records to GitHub or paste them into an AI chat.

## Local testing

Use Node 24. Run npm ci, npm test, npm run build, then npm run demo. Use the temporary invitation and code printed in the terminal. The demo stores gifts in memory only. Run npm run demo -- --open to preview the unlocked state.

## Hosting

Connect this repository to the existing etsub-gena project. Keep its private Blob store and its existing GENA_FAMILY, GENA_OWNER_DIGEST and GENA_SEAL_KEY settings. Changing the sealing key can make existing gifts unreadable. The server enforces the opening date. The hosting account administrator controls the project and its storage.
