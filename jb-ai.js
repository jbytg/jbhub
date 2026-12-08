/* ==========================================================
   JB AI  -  offline website assistant for JB HUB
   Works fully in the browser (no API key, no server).
   Loaded by index.html, dashboard.html and about_us.html with:  <script src="jb-ai.js"></script>
   To teach it something new, add an entry to KNOWLEDGE below
   (id, title, keys = words/phrases people may type, answer).
   ========================================================== */
(function () {
  'use strict';

  /* ---------------- 1. KNOWLEDGE BASE ---------------- */
  const SITE = {
    name: 'JB HUB',
    url: 'https://hub.jbnet.dpdns.org/',
    credit: 'JB YT GAMER',
    owner: 'Johan Biju',
    email: 'johanbiju15@gmail.com'
  };

  const KNOWLEDGE = [
    {
      id: 'about',
      title: 'About JB HUB',
      keys: ['about', 'jb hub', 'jbhub', 'platform', 'details', 'info', 'introduce', 'overview', 'this website', 'this site', 'the website', 'what is this', 'website'],
      answer:
        '**JB HUB** is a Digital and Cloud Platform: an all-in-one **Cloud Workspace** and **Cyber Arcade**.\n' +
        'It is free, fast and completely **ad-free**, built for both work (notes, chat) and play (11 arcade games).\n' +
        'Website: ' + SITE.url + '\nOwner: ' + SITE.owner + ' (' + SITE.email + ')'
    },
    {
      id: 'sections',
      title: 'Sections / menu',
      keys: ['section', 'sections', 'menu', 'tabs', 'pages', 'what can i do', 'navigation', 'sidebar', 'three dots', 'menu items', 'menu options'],
      answer:
        'Open the **three-dots button** (top-left) to see the menu – the dots stretch into three lines while it is open:\n' +
        '• **Settings** – performance options\n' +
        '• **Notes** – private notes\n' +
        '• **Global Chat** – public chat\n' +
        '• **Cyber Arcade** – 11 games (all with a Pause button)\n' +
        '• **Bug & Suggest** – send bugs/ideas\n' +
        '• **Leaderboard** – arcade high scores\n' +
        '• **Tools** – **JB TV** (10,000+ free channels) and **JB GUARD** (helps to secure accounts)\n' +
        '• **Admin Message** – rules & announcements\n' +
        '• **Account** – your profile\n' +
        '• **About Us**\n' +
        '• **Admin Panel** – admins only\n' +
        '• **Logout**'
    },
    {
      id: 'notes',
      title: 'Notes',
      keys: ['note', 'notes', 'private note', 'save note', 'write note', 'diary', 'notebook', 'my notes', 'add note', 'new note', 'create note'],
      answer:
        '**Notes** (⋮ menu → Notes) keeps your private notes in the cloud:\n' +
        '• Type a **title** and your text, then press **Save Note**\n' +
        '• Saved notes appear as cards – you can **edit** or **delete** each one\n' +
        '• To colour words, **highlight them in the box first**, then choose a colour\n' +
        '• Saving needs an internet connection\n' +
        '• Every member has **10 MB** of notes storage – a bar at the top shows how much is used; delete old notes to free space when it is full (admins have no limit)\n' +
        'Other users cannot see your notes.'
    },
    {
      id: 'chat',
      title: 'Global Chat',
      keys: ['chat', 'global chat', 'message', 'messages', 'talk', 'public chat', 'cooldown', 'cool off', 'delete message', 'who deleted my message', 'message deleted', 'my message disappeared', 'message removed', 'moderator deleted', 'chat moderation', 'chat rules'],
      answer:
        '**Global Chat** is a public chat that everyone can see.\n' +
        '• Messages automatically clear every **24 hours**.\n' +
        '• There is a **5 second cooldown** between messages.\n' +
        '• You can delete your own messages anytime.\n' +
        '• **Admins** and **sub admins with the chat permission** can delete members\' messages that break the rules (a sub admin can never delete an admin\'s message).\n' +
        '• Admins can clear all messages.'
    },
    {
      id: 'arcade',
      title: 'Cyber Arcade',
      keys: ['arcade', 'game', 'games', 'play', 'cyber arcade', 'how many games', 'list games', 'fun'],
      answer:
        '**Cyber Arcade** has **11 games**:\n' +
        '1. Cyber Snake\n2. Memory Matrix\n3. Cyber Flap (Flappy Bird style)\n4. Brick Breaker\n5. 2048\n6. Glitch Hunter\n7. Neon Dodger\n8. Space Invaders\n9. Cyber Runner (endless runner)\n10. Stack Tower (endless stacker)\n11. Neon Racer (endless lane racer)\n' +
        'Most have on-screen touch controls for mobile, and **every game has a Pause button** (or press **P**). Ask me about any game by name!'
    },
    {
      id: 'snake',
      title: 'Cyber Snake',
      keys: ['how to play snake', 'play snake', 'snake controls', 'snake keys', 'snake', 'cyber snake', 'snake game', 'snake level', 'snake speed'],
      answer: '**Cyber Snake** – eat the food to grow and score. PC: **Arrow keys or W/A/S/D**, **Space** to pause, **Enter** to restart. Mobile: use the on-screen **direction pad**.\nYou get **1 point per food**, level up every **5 foods** and the snake gets faster. High scores sync to the leaderboard.'
    },
    {
      id: 'memory',
      title: 'Memory Matrix',
      keys: ['how to play memory', 'play memory', 'memory controls', 'memory keys', 'memory', 'memory matrix', 'cards', 'matching', 'pairs', 'card game', 'flip cards', 'memory game'],
      answer: '**Memory Matrix** – tap two cards to flip them; matching symbols stay revealed. The cards are shuffled into new positions every game. Fewer moves and a faster time give a higher score, from **5** up to **100**. Press **P** or the Pause button to stop the timer.'
    },
    {
      id: 'flappy',
      title: 'Cyber Flap',
      keys: ['how to play flappy', 'play flappy', 'flappy controls', 'flappy keys', 'how to play flap', 'play flap', 'flap controls', 'flap keys', 'flappy', 'flap', 'cyber flap', 'bird', 'pipes', 'flappy bird'],
      answer: '**Cyber Flap** – PC: press **Space** or click the board to flap, **Enter** to restart. Mobile: tap the board or the flap button. Dodge the pipes; the game slowly speeds up the further you fly.'
    },
    {
      id: 'breakout',
      title: 'Brick Breaker',
      keys: ['how to play brick breaker', 'play brick breaker', 'brick breaker controls', 'brick breaker keys', 'how to play breakout', 'play breakout', 'breakout controls', 'breakout keys', 'breakout', 'brick', 'bricks', 'brick breaker', 'paddle', 'ball', 'lives', 'life'],
      answer: '**Brick Breaker** – PC: **Arrow keys or A/D** move the paddle, **Enter** restarts, **P** pauses. Mobile: drag your finger across the board or use the buttons. You have **3 lives**.\nIt is **hard on purpose**: the top bricks take **2–3 hits** (white dots show the hits left), the ball gets faster with every bounce, the paddle shrinks each level and the whole wall slowly **creeps down** – if it reaches the red dashed line the run ends. Clear the board to reach the **next level** (it never ends).\nScoring: **1–3 points per brick** (tougher bricks give more) and **+5 × level** for clearing a board.'
    },
    {
      id: '2048',
      title: '2048',
      keys: ['how to play 2048', 'play 2048', '2048 controls', '2048 keys', '2048', 'tiles', 'merge', 'swipe', 'tile game', 'number game'],
      answer: '**2048** – PC: **Arrow keys or W/A/S/D** slide the tiles. Mobile: **swipe**. **P** pauses. Merge matching tiles and reach **2048** (and beyond – it keeps going).\nThis version is **hard mode**: more **4s** appear as you play, **two tiles** pop up every 4th move after move 12, and **stone blocks** (🪨) appear every 10 moves – they cannot slide or merge and crumble after 22 moves.\nYour score is the merged value **divided by 10**. Your best score is saved on this device.'
    },
    {
      id: 'glitch',
      title: 'Glitch Hunter',
      keys: ['how to play glitch hunter', 'play glitch hunter', 'glitch hunter controls', 'glitch hunter keys', 'how to play glitch', 'play glitch', 'glitch controls', 'glitch keys', 'glitch', 'glitch hunter', 'hunter', 'number keys', 'glowing tile'],
      answer: '**Glitch Hunter** – hit the glowing tile before it vanishes. PC: press the number keys **1-9** that match the tile. Mobile: tap the tile. You get **+1** for every hit, miss **3** and it is game over. The pace ramps up as your score rises.'
    },
    {
      id: 'dodger',
      title: 'Neon Dodger',
      keys: ['dodge game', 'dodge keys', 'dodge controls', 'how to play dodge', 'play dodge', 'how to play neon dodger', 'play neon dodger', 'neon dodger controls', 'neon dodger keys', 'how to play dodger', 'play dodger', 'dodger controls', 'dodger keys', 'neon', 'dodger', 'neon dodger', 'falling blocks', 'dodge'],
      answer: '**Neon Dodger** – dodge the falling blocks and survive as long as you can. PC: **Arrow keys or A/D**. Mobile: touch buttons.'
    },
    {
      id: 'invaders',
      title: 'Space Invaders',
      keys: ['how to play space invaders', 'play space invaders', 'space invaders controls', 'space invaders keys', 'how to play invaders', 'play invaders', 'invaders controls', 'invaders keys', 'space invaders', 'invaders', 'space', 'alien', 'aliens', 'wave', 'waves'],
      answer: '**Space Invaders** – endless alien waves that **shoot back**. PC: **A/D or Arrow keys + Space** to fire, **P** pauses. Mobile: touch controls with a FIRE button.\nYou have **3 lives** (a short shield after a hit, and a bonus life every 4 waves). Armoured aliens take **2–3 hits** from wave 3, the aliens speed up as you kill them, and you can have only **3 shots** on screen at once. If they reach the bottom the run ends.\nScoring: **1 point** per alien, **2** for armoured ones, **+5** for every cleared wave.'
    },
    {
      id: 'runner',
      title: 'Cyber Runner',
      keys: ['how to play cyber runner', 'play cyber runner', 'cyber runner', 'runner', 'endless runner', 'runner controls', 'runner keys', 'jump over', 'duck', 'drone'],
      answer: '**Cyber Runner** – an **endless runner** that never ends, it only gets faster. PC: **Space / Up / W** to jump, hold **Down / S** to duck, **P** pauses. Mobile: tap the board or **JUMP**, hold **DUCK**. Jump over blocks and duck under drones (they appear after a few seconds). Score: **1 point for every 450 distance**.'
    },
    {
      id: 'stack',
      title: 'Stack Tower',
      keys: ['how to play stack tower', 'play stack tower', 'stack tower', 'stack', 'tower', 'stacker', 'stack controls', 'stack keys', 'drop block', 'perfect drop'],
      answer: '**Stack Tower** – drop the sliding block on top of the tower. PC: **Space / Up / Down**, **P** pauses. Mobile: tap the board or **DROP**. Any overhang is sliced off, so the tower gets thinner; a **perfect drop** keeps the width and **4 perfects in a row** even widen it. Every floor is faster. Score: **1 point per floor**, **2 for a perfect drop**.'
    },
    {
      id: 'racer',
      title: 'Neon Racer',
      keys: ['how to play neon racer', 'play neon racer', 'neon racer', 'racer', 'racing', 'race game', 'lane', 'lanes', 'traffic', 'coins', 'racer controls', 'racer keys'],
      answer: '**Neon Racer** – weave through traffic on a **4-lane road** that never ends and keeps getting faster and denser. PC: **Left/Right or A/D**, **P** pauses. Mobile: tap the left or right side of the board, or use the buttons. Every row always has a free lane. Score: **1 point for every 800 metres** plus **1 per coin**.'
    },
    {
      id: 'scoring',
      title: 'How scoring works',
      keys: ['how scoring works', 'scoring', 'points', 'how many points', 'score system', 'scoring system', 'how are points counted', 'low score', 'why scores are low', 'why is my score low'],
      answer:
        'Scores are **small numbers on purpose**, so every point counts:\n' +
        '• **Snake** – 1 per food\n• **Memory** – 5 to 100 (fewer moves and less time = more)\n• **Flappy, Glitch Hunter, Neon Dodger** – 1 per pipe / hit / dodge\n' +
        '• **Brick Breaker** – 1–3 per brick, +5 × level per cleared board\n• **2048** – merged value ÷ 10\n• **Space Invaders** – 1 per alien (2 armoured), +5 per wave\n' +
        '• **Cyber Runner** – 1 per 450 distance\n• **Stack Tower** – 1 per floor, 2 for a perfect drop\n• **Neon Racer** – 1 per 800 metres + 1 per coin\n' +
        'Leaderboards keep your best score only.'
    },
    {
      id: 'pause',
      title: 'Pause a game',
      keys: ['pause', 'pause game', 'how to pause', 'stop game', 'freeze game', 'resume', 'resume game', 'pause button', 'press p'],
      answer: '**Every arcade game can be paused**: press **P** or tap the **Pause** button above the game (Snake also uses **Space**). Press **P** or **Resume** to continue. A game also pauses **by itself** when you switch tab or app, open the menu or a pop-up, or leave the arcade, and while it is paused other keys (like Enter) are ignored.'
    },
    {
      id: 'leaderboard',
      title: 'Leaderboard',
      keys: ['leaderboard', 'score', 'scores', 'rank', 'ranking', 'high score', 'highscore', 'top players', 'best', 'top 10', 'top ten', 'winners', 'champion'],
      answer:
        'The **Leaderboard** (⋮ menu) shows a separate **top 10** list for each arcade game: Snake, Memory, Flappy Bird, Glitch Hunter, Breakout, 2048, Neon Dodger, Space Invaders, Cyber Runner, Stack Tower and Neon Racer.\n' +
        'Your **username** is what appears on the boards, and you must be **logged in and online** for a score to be saved.'
    },
    {
      id: 'bugs',
      title: 'Bug & Suggest',
      keys: ['bug', 'bugs', 'report', 'suggest', 'suggestion', 'idea', 'feedback', 'bug report', 'report bug'],
      answer: '**Bug & Suggest** – have an idea or found a bug? Write a title and message there and press **Submit**. Admins can read and reply to them.'
    },
    {
      id: 'rules',
      title: 'Admin Message',
      keys: ['admin message', 'rules', 'rule', 'announcement', 'announcements', 'notice'],
      answer: '**Admin Message** shows the rules and announcements set by the admin. Check it for the latest notices.'
    },
    {
      id: 'login',
      title: 'Login & Sign up',
      keys: ['login', 'log in', 'sign in', 'signin', 'sign up', 'signup', 'register', 'create account', 'new account', 'join', 'google', 'continue with google', 'how to create account', 'how to make account', 'make account', 'make an account', 'create an account', 'open account', 'open an account', 'register account', 'how to register', 'how to sign up', 'how to join'],
      answer:
        '**Login:** enter your **username or email** and password, or press **Continue with Google**.\n' +
        '**Create Account:** choose a username (shown on leaderboards), date of birth, gender and a password (a strength bar helps you), tick **Verify as human**, then confirm via the **email verification link** we send you. ' +
        'Your account is created once the email is verified.'
    },
    {
      id: 'forgot',
      title: 'Forgot password',
      keys: ['forgot', 'forget', 'reset', 'lost password', 'password reset', 'forgot password', 'reset password', 'no account found', 'new password', 'recover account', 'recover password'],
      answer:
        'On the login screen press **Forgot password?**, type the **email** on your account, type the characters of the **captcha**, and press send. You will get an email with a link to set a new password (check **spam** too). Then log in with the new password.\n' +
        'For privacy the page shows the **same message whether or not the email is registered**, so if no email arrives, check the spelling and try the email you signed up with. You can ask for a new link once a minute.\n' +
        'Google accounts have no password: use **Continue with Google** instead.'
    },
    {
      id: 'password',
      title: 'Passwords',
      keys: ['password', 'strong password', 'strength', 'change password', 'password length', 'password rules', 'minimum password', 'confirm password'],
      answer:
        'Passwords must be **at least 6 characters**. The sign-up form shows a **Password Strength** bar and asks you to type it twice. To change it later go to **Account → Change Password** and enter your **current password**.\n' +
        'Passwords are verified by **Firebase Authentication**, so they are not kept as plain text in the JB HUB database. If you changed your password and cannot log in, use **Forgot password?** once to re-sync it.\n' +
        'Tip: use a strong password that you do not use on any other website, and never share it.'
    },
    {
      id: 'verify',
      title: 'Email verification',
      keys: ['verify', 'verification', 'verified', 'email link', 'human', 'human verification', 'captcha', 'human check', 'verify as human', 'arithmetic', 'math test', 'robot', 'not a robot', 'verify email'],
      answer:
        '**Email verification:** after you press Create Account we send a link to your email. Open it, return to JB HUB and press **I\'ve verified my email** (it also re-checks every few seconds). Your account is created only once the email is verified. No email? Check spam or press **Resend link**.\n' +
        '**Verify as human:** on the sign-up form tick the checkbox, press the test button and solve the small **addition sum** (for example 7 + 5). A wrong answer shows "Incorrect answer! Please try again."'
    },
    {
      id: 'account',
      title: 'Account',
      keys: ['account', 'profile', 'username', 'change username', 'email', 'dob', 'birth', 'gender', 'update account', 'edit profile'],
      answer:
        'In **Account** you can update your **username, email, date of birth, gender** and **password**. ' +
        'You must type your **current password** to save changes, and you can make up to **2 account updates per day**.'
    },
    {
      id: 'delete',
      title: 'Delete account',
      keys: ['delete account', 'remove account', 'danger zone', 'close account', 'delete my account', 'erase account', 'deactivate', 'delete everything'],
      answer: 'Go to **Account → Danger Zone → Delete My Account**. You must type your **current password**, and a confirmation window appears first. Deleting permanently removes your private notes, scores and account records **and your login**, so it **cannot be undone**. If an admin deletes an account, the login is removed the next time that person tries to log in with their email, and they can sign up again.'
    },
    {
      id: 'settings',
      title: 'Settings / graphics modes',
      keys: ['settings', 'setting', 'graphics', 'graphic', 'graphics mode', 'graphics settings', 'low graphics', 'medium graphics', 'high graphics', 'ultra graphics', 'quality', 'default graphics', 'performance', 'lag', 'slow', 'laggy', 'lagging', 'lags', 'freeze', 'stuck', 'fast', 'speed', 'animation', 'animations', 'particles', 'blur', 'glow', 'low mode', 'ultra mode', 'optimize', 'reduce motion', 'smooth', 'hang', 'hanging', 'battery', 'fps'],
      answer:
        'Open **Settings** from the ⋮ menu (it is available even before login) and choose a **graphics mode**:\n' +
        '• **Low** – static background, no blur, no animations (best for slow phones)\n' +
        '• **Medium** – light animated background, smooth and battery friendly (**default for every new user**)\n' +
        '• **High** – glass blur, glowing text and buttons\n' +
        '• **Ultra** – sharper, denser background and extra glow (needs a strong device)\n' +
        'Tap a mode, then press **Confirm**. Your choice is saved on this device. If the site lags, switch to **Low**.\n' +
        'The window also shows whether your device\'s own **Reduce Motion** setting is on – if it is, motion looks switched off whatever mode you pick.'
    },
    {
      id: 'admin',
      title: 'Admin Panel',
      keys: ['admin', 'admins', 'what can admins do', 'admin panel', 'administrator', 'manage', 'control', 'admin powers', 'what can admin do', 'become admin', 'get admin'],
      answer:
        'The **Admin Panel** is only visible to admins. Admins can:\n' +
        '• edit the About text, rules and Special Thanks\n' +
        '• set **section maintenance** or a full **Server Shutdown**\n' +
        '• send a **temporary notification** to every member who is online\n' +
        '• manage user accounts (see who is online/offline, give **temporary or permanent bans** with a reason, send a **password reset email** – admins cannot see passwords)\n' +
        '• read bug reports, set **Pending / In Progress / Solved** and reply\n' +
        '• manage leaderboard entries for all 11 games\n' +
        '• control notes and clear Global Chat\n' +
        '• give or remove **admin rights** (an admin cannot remove their own) and **delete accounts** – a deleted person\'s login is removed from Authentication when they next try to log in with their email\n' +
        'Admin access is given by the owner, so it cannot be requested here. New accounts are **never** made admin automatically – an existing admin has to switch the role on in the Admin Panel.'
    },
    {
      id: 'sub_admin',
      title: 'Sub Admin (limited moderator)',
      keys: ['sub admin', 'subadmin', 'sub-admin', 'moderator', 'moderators', 'mod panel', 'moderator panel', 'limited admin', 'helper admin', 'junior admin', 'make sub admin', 'promote member', 'promote a member', 'what can a sub admin do', 'sub admin permissions', 'become moderator', 'how to become sub admin', 'how to become moderator', 'apply for moderator', 'apply sub admin', 'moderator panel', 'moderator access', 'junior moderator'],
      answer:
        'A **Sub Admin** is a member that an admin promoted to a **limited moderator**. They are not a full admin.\n' +
        '• An admin picks the person in **Admin Panel → User Accounts → Make Sub Admin** and switches on only what they may do:\n' +
        '• **Moderate Global Chat** – delete members\' messages (never an admin\'s message)\n' +
        '• **Handle Bug & Suggest** – read all reports, set the status and reply (cannot delete them)\n' +
        '• **Send notifications** – the temporary banner for everyone online\n' +
        '• **View members online / offline** – see usernames and whether each is online or offline (no personal details)\n' +
        '• **Temporary bans** – ban a regular member for 1–7 days and lift only the bans they placed\n' +
        'Sub admins get a **Moderator Panel** in the menu. They can **not** open the Admin Panel, see member details, change settings, shutdown or maintenance, delete users, or make anyone admin or sub admin. An admin can change or remove the access at any time.'
    },
    {
      id: 'maintenance',
      title: 'Maintenance (locked sections)',
      keys: ['maintenance', 'under maintenance', 'section locked', 'locked section', 'section closed', 'tab closed', 'tab locked', 'tab under maintenance', 'this section is closed', 'black screen', 'section not working', 'tab disabled', 'feature disabled'],
      answer:
        'Admins can put one of these sections **under maintenance**: Notes, Global Chat, Cyber Arcade, Bug & Suggest, Leaderboard or Tools. Only that section is locked – the rest of JB HUB keeps working, and it opens again when the admin switches it back on.\n' +
        'A full **Server Shutdown** is different (it closes everything for regular members) – ask me about **Server Shutdown**. If a section stays locked for a very long time, email **' + SITE.email + '**.'
    },
    {
      id: 'banned',
      title: 'Suspended account',
      keys: ['suspended', 'banned', 'ban', 'blocked', 'temporary ban', 'permanent ban', 'unban', 'appeal', 'why banned', 'ban reason', 'suspension', 'account suspended', 'got banned', 'i am banned', 'ban time', 'ban countdown', 'how long is the ban', 'ban finished', 'ban over', 'when will i be unbanned', 'get unbanned', 'remove ban', 'lift ban', 'ban removed', 'ban mistake', 'unfair ban'],
      answer:
        '**Account Suspended** means an admin banned the account (a **sub admin** can only give short **temporary** bans of 1 to 7 days). The notice page shows the ban **type** (Temporary or Permanent), the **reason**, and for a temporary ban the **end date with a live countdown**. When the time is over it tells you that you can log in again – no need to ask anyone.\n' +
        'Permanent bans and mistakes: email the owner at **' + SITE.email + '** with your **username** and explain what happened. (The different message **Logged Out For Safety** just means your account was logged in on another device.)'
    },
    {
      id: 'security',
      title: 'Security & data',
      keys: ['secure', 'security', 'safe', 'safety', 'firebase', 'database', 'cloud', 'sync', 'hacked', 'hacker', 'trust', 'trustworthy', 'scam', 'fake', 'legit', 'is it safe'],
      answer:
        'JB HUB is a cloud platform: accounts, notes, chat and leaderboards are synced through **Firebase** (database + authentication) over the internet. Your notes are private to your account, and the database rules only let you read and change **your own** data.\n' +
        'Passwords are checked by **Firebase Authentication** on Firebase\'s servers, which also **blocks repeated wrong guesses**. The password is **never stored in the JB HUB database**, and admins cannot see it. Admin rights and bans are kept in protected places that only admins can change, and chat, notes and bug reports have **server-side cool-downs** against spam.\n' +
        'To stay safe: never share your password, use one you do not use elsewhere, log out on shared devices, and do not store very sensitive information in notes. If you notice something suspicious, email **' + SITE.email + '**.'
    },
    {
      id: 'price',
      title: 'Free / ads',
      keys: ['is it free', 'is jb hub free', 'is free', 'free to use', 'free or paid', 'any charges', 'any fees', 'fees', 'subscription', 'premium', 'donate', 'paid or free', 'free', 'cost', 'price', 'paid', 'money', 'ads', 'ad-free', 'advertisement', 'pay'],
      answer: 'JB HUB is **100% free** and **completely ad-free**.'
    },
    {
      id: 'mobile',
      title: 'Mobile support',
      keys: ['mobile', 'phone', 'android', 'iphone', 'ios', 'touch', 'tablet', 'responsive', 'device', 'pc', 'keyboard', 'controls'],
      answer: 'JB HUB works on phones, tablets and PC. Games have **on-screen touch controls** for mobile and **keyboard controls** (arrow keys / A-D / Space) on PC.'
    },
    {
      id: 'creator',
      title: 'Creator / thanks',
      keys: ['creator', 'owner', 'made by', 'who made', 'developer', 'author', 'special thanks', 'credit', 'jb yt gamer', 'youtube', 'who created', 'founder', 'johan', 'biju', 'johan biju', 'who built', 'who owns', 'your owner', 'your creator', 'owner name', 'creator name', 'who is johan', 'who developed', 'who designed', 'who coded', 'who is the owner', 'who made this', 'who made this website', 'who made this site', 'who created this', 'who made it', 'who is behind', 'who runs this', 'who created jb hub', 'who made jb hub'],
      answer:
        'JB HUB was created by **Johan Biju**.\n' +
        'Contact: **' + SITE.email + '**\n' +
        'Under **About Us → Special Thanks** the site credits **' + SITE.credit + '**.'
    },
    {
      id: 'link',
      title: 'Website link',
      keys: ['link', 'url', 'address', 'domain', 'open website', 'visit', 'website link', 'site link', 'share', 'invite', 'invite friends'],
      answer: 'Official website: **' + SITE.url + '**\nShare this link with friends so they can join too!'
    },
    {
      id: 'tech',
      title: 'Technology',
      keys: ['tech', 'technology', 'built with', 'made with', 'framework', 'tailwind', 'html', 'javascript', 'stack', 'source code'],
      answer: 'The site is a single-page web app using **HTML, JavaScript, Tailwind CSS, Font Awesome** and **Firebase** (Realtime Database + Authentication).'
    },
    {
      id: 'logout',
      title: 'Logout',
      keys: ['logout', 'log out', 'sign out', 'signout', 'exit'],
      answer: 'Open the three-dots menu and press **Logout** (red button at the bottom).'
    },

    /* ====== NEW: location, features, purpose, getting started ====== */
    {
      id: 'menu_location',
      title: 'Where is the menu',
      keys: ['main menu', 'where is menu', 'where is the menu', 'menu located', 'menu location', 'menu button', 'find menu', 'open menu', "cant find menu", "can't find menu", 'locate menu', 'where menu', 'menu missing', 'no menu', 'side menu', 'hamburger', 'where is settings', 'where is notes', 'where is chat', 'where is leaderboard', 'where are games', 'where is arcade', 'where is account', 'where is logout', 'where to find'],
      answer:
        'The **main menu** is the **three-dots button (⋮)** in the **top-left corner** of the screen. Tap it and a side menu slides in from the left.\n' +
        '• **Before login** it shows only **Settings** (the **About Us** link is on the login screen).\n' +
        '• **After login** it also shows Notes, Global Chat, Cyber Arcade, Bug & Suggest, Leaderboard, Tools, Admin Message, Account, About Us and **Logout** (red, at the bottom).\n' +
        'Tap the **×** at the top of the menu, or tap anywhere outside it, to close it.'
    },
    {
      id: 'features_all',
      title: 'Features overview',
      keys: ['all features', 'what features', 'about features', 'about the features', 'jb hub features', 'features of', 'tell about features', 'list features', 'feature list', 'main features', 'highlights', 'what does it offer', 'what do you offer', 'capabilities', 'features', 'feature'],
      answer:
        '**JB HUB features:**\n' +
        '• **Cloud Notes** – private notes with text-colour highlighting, edit and delete, synced to your account\n' +
        '• **Global Chat** – public chat that resets every 24 hours\n' +
        '• **Cyber Arcade** – 11 games with touch and keyboard controls, all with a Pause button\n' +
        '• **Tools** – **JB TV** (10,000+ free channels) and **JB GUARD** (helps to secure accounts)\n' +
        '• **Leaderboards** – a separate ranking for every game\n' +
        '• **Bug & Suggest** – send bugs/ideas and read admin replies\n' +
        '• **Secure accounts** – email verification, Google login, password reset, human check\n' +
        '• **Account tools** – edit profile, change password, delete account\n' +
        '• **Performance settings** – low-lag mode for slow devices\n' +
        '• **Admin tools** – announcements, maintenance mode, moderation\n' +
        '• **100% free and ad-free**, works on phone, tablet and PC\n' +
        'Ask me about any of them for details.'
    },
    {
      id: 'purpose',
      title: 'What is it used for',
      keys: ['use', 'uses', 'useful', 'usage', 'what is the use', 'what is it used for', 'used for', 'why use', 'why should i use', 'benefit', 'benefits', 'advantage', 'advantages', 'what is it for', 'what for', 'why jb hub', 'is it worth'],
      answer:
        'JB HUB gives you one free place for **work and play**:\n' +
        '• Save **private notes** and open them again from any device\n' +
        '• Talk with other users in **Global Chat**\n' +
        '• Play **11 arcade games** and compete on **leaderboards**\n' +
        '• Send **bugs and ideas** straight to the admin\n' +
        'There are no ads, and you just open the website to use it.'
    },
    {
      id: 'getting_started',
      title: 'Getting started',
      keys: ['how to use', 'how do i use', 'how to start', 'get started', 'getting started', 'beginner', 'guide', 'tutorial', 'first time', 'new user', 'new here', 'steps', 'where to start'],
      answer:
        '**Getting started:**\n' +
        '1. Open ' + SITE.url + '\n' +
        '2. Press **Create Account** (verify your email) or **Continue with Google**\n' +
        '3. Tap the **three-dots button (⋮)** at the top-left\n' +
        '4. Pick **Notes**, **Global Chat** or **Cyber Arcade** and enjoy\n' +
        'Tip: if the site feels slow, open **Settings** and turn on the performance options.'
    },
    {
      id: 'how_play',
      title: 'How to play games',
      keys: ['how to play', 'how do i play', 'start game', 'start a game', 'play game', 'open game', 'game not starting', 'game controls', 'restart game', 'play again', 'pause'],
      answer:
        'Open the **⋮ menu → Cyber Arcade**, choose a game and press **Start** (or tap/click the game). ' +
        'On PC use **arrow keys / A-D / Space**; on mobile use the **on-screen buttons** or touch.\n' +
        'Press **P** (or the **Pause** button) to pause any game. When a game ends press **Play Again**. Ask me about any game by name for its exact controls.'
    },
    {
      id: 'score_save',
      title: 'How scores are saved',
      keys: ['how to get on leaderboard', 'get on leaderboard', 'appear on leaderboard', 'not on leaderboard', 'my score not showing', 'score not showing', 'score not saving', 'score not saved', 'score missing', 'scores saved', 'save score', 'save my score', 'personal best', 'best score', 'leaderboard not updating'],
      answer:
        'To appear on the **Leaderboard**: be **logged in**, be **online**, and finish a game. Your **username** is shown and the board keeps your **best** score.\n' +
        'Games also remember your best score in your browser. If a score does not show, check your internet, refresh and try again. Scores are small numbers by design – ask me about **scoring**.'
    },
    {
      id: 'notes_color',
      title: 'Notes: colour, edit, delete',
      keys: ['colour my note', 'color my note', 'colour note', 'color note', 'change colour', 'change color', 'coloured text', 'colored note', 'how to colour', 'how to color', 'color', 'colour', 'text color', 'text colour', 'highlight', 'highlight text', 'colored text', 'edit note', 'delete note', 'update note', 'format note', 'change note', 'remove note'],
      answer:
        'In **Notes** you can **edit** or **delete** a saved note from your list. To colour text, **highlight (select) the words in the note box first**, then pick a colour. ' +
        'If you see "Highlight text in the box first to apply color", you tried to colour without selecting any text.'
    },
    {
      id: 'contact',
      title: 'Contact the owner',
      keys: ['contact', 'contact owner', 'contact admin', 'contact us', 'contact email', 'email owner', 'owner email', 'owner mail', 'owner gmail', 'admin email', 'support email', 'your email', 'email address', 'mail id', 'email id', 'gmail', 'johanbiju15', 'support', 'customer care', 'talk to admin', 'talk to owner', 'speak to owner', 'report user', 'complain', 'complaint', 'reach admin', 'reach owner', 'get in touch', 'helpline', 'whatsapp', 'phone number', 'call owner', 'owner number', 'mail owner', 'send email', 'email you'],
      answer:
        '**Contact the owner:** email **' + SITE.email + '** (Johan Biju).\n' +
        'While you are logged in you can also use **Bug & Suggest** (⋮ menu) – admins read it and reply there. I do not know of a phone number, so email is the best way.\n' +
        'Tip: include your **username** and describe the problem (copy the exact red message if there was one).'
    },
    {
      id: 'future',
      title: 'New games / feature requests',
      keys: ['new game', 'new games', 'more games', 'add game', 'add a game', 'coming soon', 'upcoming', 'request feature', 'feature request', 'new feature', 'new features', 'next update'],
      answer: 'Have an idea for a new game or feature? Send it in **Bug & Suggest** – admins read every suggestion. I cannot promise what will be added, but suggestions are how the site grows.'
    },
    {
      id: 'ai_about',
      title: 'About JB AI',
      keys: ['are you chatgpt', 'are you real ai', 'are you a bot', 'are you human', 'are you ai', 'how do you work', 'chatgpt', 'gpt', 'gemini', 'offline ai', 'what can you do', 'what can you help', 'your features', 'commands', 'how to ask', 'help me'],
      answer:
        'I am **JB AI**, a helper built into JB HUB. I am **not** ChatGPT: I run in your browser and match your question to what I know about the site, so nothing you type is sent anywhere.\n' +
        'Ask me about: the **menu**, **features**, **games**, **sign-up/login**, **errors**, **chat**, **notes**, **leaderboard**, **account**, **settings**, **who made JB HUB** and more. If I do not understand, try different words.'
    },

    /* ====== NEW: error help ====== */
    {
      id: 'err_overview',
      title: 'Errors – why they happen',
      keys: ['error', 'errors', 'why error', 'why this error', 'error happens', 'error message', 'red message', 'red box', 'problem', 'problems', 'issue', 'issues', 'not working', "doesn't work", 'doesnt work', 'failed', 'something went wrong', 'troubleshoot', 'fix error', 'error fix'],
      answer:
        'A **red message** at the top of the screen means something went wrong. Tell me its exact words and I can explain it. The most common ones:\n' +
        '• **No Internet / Cant connect to server** – connection problem\n' +
        '• **Invalid username/email or password** – wrong login details\n' +
        '• **Username/email already exists** – already registered\n' +
        '• **Please wait Ns before sending another message** – chat cooldown\n' +
        '• **Daily limit reached** – only 2 account updates per day\n' +
        '• **Could not save score / leaderboard blocked** – the database could not be reached\n\n' +
        '**General fixes:** check your internet, wait a few minutes and try again (note: refreshing the page signs you out, so you would have to log in again). The site may also be in **maintenance**. If it keeps happening, report it in **Bug & Suggest** or email **' + SITE.email + '**.'
    },
    {
      id: 'err_network',
      title: 'No Internet / Cant connect to server',
      keys: ['connecting screen', 'connecting animation', 'connecting screen animation', 'loading animation', 'loader', 'did you know', 'tips while loading', 'no internet', 'cant connect', "can't connect", 'cant connect to server', 'connect to server', 'connecting to server', 'still connecting', 'retry now', 'loading screen', 'startup screen', 'stuck on loading', 'taking long', 'taking too long', 'website not opening', 'page not loading', 'not loading', 'loading forever', 'connection lost', 'reconnecting', 'connection', 'internet', 'wifi', 'wi-fi', 'network', 'server connection', 'connected again'],
      answer:
        '**"Connecting to server…"** appears each time you open JB HUB and normally lasts about a second (you will see an animated loader with a "Did you know?" tip that changes every few seconds), then you see your saved accounts or the login page. If it takes longer, press **Retry now**. After about 20 seconds it shows **Can\'t connect to server** with the most likely cause marked, and JB HUB keeps **retrying by itself** until the server answers.\n' +
        '**Causes and fixes:**\n' +
        '• **Internet off or weak** – turn Wi-Fi/mobile data on, move closer to the router, or switch networks\n' +
        '• **Security check could not verify your browser** – wait a few seconds and press Retry; make sure Google reCAPTCHA is not blocked and your browser is up to date\n' +
        '• **Ad-blocker, VPN or privacy tool** – turn it off for this site, or try a private window or another browser\n' +
        '• **School/office/public Wi-Fi** – try mobile data\n' +
        '• **Wrong date/time** – turn on automatic date & time\n' +
        '• **Old copy of the site** – reload with Ctrl+Shift+R or clear this site\'s data (reloading signs you out)\n' +
        '• **Server busy or under maintenance** – wait a few minutes and retry; if it continues, email **' + SITE.email + '**\n' +
        '• **Network blocks the connection method** – JB HUB then switches itself to a slower but more compatible method and remembers it for this device\n' +
        '• **Opened inside Facebook, Instagram, WhatsApp, Telegram…** – open the link in Chrome or Safari instead\n' +
        'Later, if the connection drops while you are using the site, **Connection lost. Reconnecting…** appears after a few seconds and **Connected to server again** when it is back.'
    },
    {
      id: 'err_login',
      title: 'Login errors',
      keys: ['invalid username', 'invalid password', 'wrong password', 'incorrect password', 'invalid credentials', 'invalid username or password', 'password wrong', 'not able to login', 'unable to login', 'login failed', 'login error', "cant log in", "can't log in", "cant login", "can't login", 'cannot login', 'cant sign in', "can't sign in", 'login not working', 'account uses google', 'account removed', 'renamed'],
      answer:
        'If login fails:\n' +
        '• **Invalid username/email or password** – check spelling and Caps Lock, or try your **email** instead of the username. Forgot it? Press **Forgot password?**\n' +
        '• **This account uses Google sign-in** – tap **Continue with Google** instead of typing a password.\n' +
        '• **This account was removed or renamed** – just log in again. If an admin deleted it you will be told, and you can **sign up again** with the same email.\n' +
        '• **Could not connect this account to Firebase Authentication** – re-check the email and your current password.\n' +
        '• **Account Suspended** – an admin restricted the account; email **' + SITE.email + '**.\n' +
        '• **Security check / captcha** – appears after 3 wrong attempts; type the characters shown.\n' +
        '• **Too many attempts** – Firebase temporarily paused sign-in after repeated wrong passwords; wait a few minutes or use **Forgot password?**\n' +
        '• **No Internet / Cant connect to server** – fix your connection first.'
    },
    {
      id: 'login_captcha',
      title: 'Login captcha / too many attempts',
      keys: ['captcha', 'security check', 'verify human', 'prove human', 'prove you are human', 'wrong attempts', 'too many wrong', 'too many login', 'three times', '3 times', 'more than 3', 'captcha login', 'login captcha', 'why captcha', 'captcha appears', 'captcha not working', 'wrong captcha', 'incorrect captcha', 'new captcha', 'refresh captcha', 'cant read captcha', "can't read captcha", 'enter the characters', 'characters you see'],
      answer:
        'After **3 wrong username/email or password attempts**, a **Security check** (captcha) appears on the login form. Type the **5 characters** shown in the picture to continue.\n' +
        '• Can\'t read it? Tap the **refresh (↻) button** for a new one. A new captcha also appears after every failed attempt.\n' +
        '• **Incorrect captcha** just means the characters did not match – letters are not case-sensitive, and the code never contains 0, O, 1 or I.\n' +
        '• It disappears after a **successful login**, and old failed attempts are forgotten after **30 minutes**.\n' +
        '• Besides the captcha, **Firebase blocks repeated wrong guesses on its own servers** – if you see **Too many attempts**, wait a few minutes or use **Forgot password?**.\n' +
        'Forgot your details? Use **Forgot password?** or **Continue with Google**.'
    },
    {
      id: 'tools',
      title: 'Tools / JB TV / JB GUARD',
      keys: ['tools', 'tool', 'tools section', 'tools menu', 'extra tools', 'jb tv', 'jbtv', 'tv', 'jb television', 'open jb tv', 'where is jb tv', 'what is jb tv', 'jb guard', 'jbguard', 'guard', 'what is jb guard', 'open jb guard', 'secure accounts', 'secure my account', 'channels', 'free channels', 'how many channels', 'how many free channels', 'tv channels', 'live tv', 'watch tv', 'watch tv online', '10000 channels', 'iptv'],
      answer:
        'Open the **⋮ menu → Tools** (you need to be logged in). It contains two tools, and each opens in a **new tab**, so you do not lose your JB HUB session:\n' +
        '• **JB TV** – watch **10,000+ free channels** – **https://tv.jbhub.ryzn.pro/**\n' +
        '• **JB GUARD** – helps to **secure accounts** – **https://guard.jbhub.ryzn.pro/**\n' +
        'New tools will appear in the same place.'
    },
    {
      id: 'saved_accounts',
      title: 'Saved accounts on this device',
      keys: ['saved accounts', 'saved account', 'save account', 'save this account', 'save account on this device', 'remember account', 'account chooser', 'choose account', 'choose an account', 'pick account', 'use another account', 'previous accounts', 'earlier accounts', 'early accounts', 'old accounts', 'accounts i logged in', 'remove saved account', 'forget account', 'quick login', 'login quickly', 'welcome back', 'my accounts', 'accounts on this device', 'accounts list'],
      answer:
        '**Saved accounts:** when you log in you can tick **Save this account on this device**. Next time you open the website, JB HUB shows a **Choose an account** list with the accounts saved on that device:\n' +
        '• Tap an account to sign in – for a password account your username is filled in and you only type your **password**; a Google account continues with Google\n' +
        '• Tap **Use another account** to log in with a different one or create a new account\n' +
        '• Tap the **×** next to an account to remove it from this device\n' +
        '• If nothing is saved you go straight to the normal login page\n' +
        '• If you change your username in **Account**, the saved entry (and its saved password) updates by itself\n' +
        'JB HUB saves your username (and email, to pick the right Google account) on that device. A password is saved **only if you also tick "Also save my password"**, and then it is stored encrypted – see **Save password**. Do not save accounts on a shared or public computer.'
    },
    {
      id: 'save_password',
      title: 'Save password',
      keys: ['save password', 'save my password', 'also save my password', 'also save my login', 'save my login', 'remember password', 'saved password', 'one tap login', 'one tap', 'tap to login', 'click account to login', 'auto login', 'login automatically', 'key icon', 'forget saved password', 'remove saved password', 'delete saved password', 'password not saving', 'password not saved', 'saved password not working', 'out of date', 'google password', 'google not saving', 'google one tap', 'stay signed in', 'google account password', 'google login not saving'],
      answer:
        '**Save my login (one-tap):** on the login form tick **Save this account on this device**, then **Also save my login on this device**, and log in. Next time, tap that account in **Choose an account** and JB HUB logs you in straight away. Accounts set up this way show a **key icon**.\n' +
        '• **Password accounts:** the password is **encrypted** and kept **on this device only**. If it stops working (for example you changed it) it is deleted and you are asked to type the new one.\n' +
        '• **Google accounts** have no password, so JB HUB keeps your **Google sign-in** on this device instead: a tap signs you in with no Google pop-up. If that sign-in has expired or was removed, the normal Google window opens.\n' +
        '• A device keeps **one** Google sign-in at a time, so with two saved Google accounts only the one you used last is instant; the other opens Google with its e-mail pre-selected.\n' +
        '• Tap **×** to remove an account together with its saved login. Unticking **Also save my login** at your next login also removes it.\n' +
        '• If the security check (captcha) is active, you still have to solve it.\n' +
        '• Be careful: anyone who can use this browser can tap the account and get in. Use this only on your own phone or computer, never on a shared one.'
    },
    {
      id: 'notifications',
      title: 'Admin notifications',
      keys: ['notification', 'notifications', 'admin notification', 'notification from admin', 'send notification', 'temporary notification', 'temporary message', 'live notification', 'broadcast', 'alert from admin', 'popup message', 'pop up message', 'banner', 'bell', 'announcement banner', 'message for everyone', 'message to all members', 'notify members', 'notify all'],
      answer:
        '**Admin notifications:** an admin can send a short message (up to 200 characters) to **every member who is online – and to anyone looking at the login page**. It appears as a **blue banner at the top of the screen** with a bell icon, a **time-left bar** and a "… s left" label, and it **disappears by itself** after 15 seconds, 30 seconds, 1 minute or 5 minutes – whatever the admin chose.\n' +
        '• You can close it early with the **×** button; it will not come back.\n' +
        '• It is only for people who are on the site when it is sent (or open it before it expires) – it is not saved, so nothing is waiting for you later.\n' +
        '• **Admins:** open the **Admin Panel → Send Notification**, type the message, pick how long it shows and press **Send to online members**. **Clear now** removes it for everyone.\n' +
        'For permanent rules and announcements, see **Admin Message**.'
    },
    {
      id: 'enter_key',
      title: 'Enter key on the login form',
      keys: ['enter key', 'press enter', 'pressing enter', 'enter button', 'next field', 'enter not working', 'enter to login', 'submit with enter', 'keyboard login', 'go to password', 'move to password'],
      answer: 'On the login form press **Enter** in the username box to jump to the **password** box, then **Enter** again to **log in**. On Sign Up, Enter in the password box moves to **Confirm Password**, and Enter there creates the account. Enter also works in the captcha box.'
    },
    {
      id: 'login_speed',
      title: 'Slow login / welcome screen',
      keys: ['slow login', 'login slow', 'login is slow', 'login taking long', 'login takes time', 'login takes long', 'login not fast', 'fast login', 'how long login', 'signing in', 'welcome screen', 'skip welcome', 'welcome animation', 'welcome message', 'takes time to login', 'logging in slow'],
      answer:
        '**Login speed:** pressing **Login** now shows **Signing in…** at once. JB HUB looks up your account while you are typing your password, so most of the waiting is already done when you press the button. A **welcome screen** shows for about 1.4 seconds (tap it to skip), and your data loads in the background while it is showing.\n' +
        'If it still feels slow:\n' +
        '• check your internet connection – on a weak signal every step takes longer\n' +
        '• open **Settings** and choose **Low** or **Medium** graphics\n' +
        '• if you see **Connecting to server…**, wait for it or press **Retry now**\n' +
        '• logging in with your **username** is a little quicker than with your email\n' +
        'Wrong details three times shows a security check, and Firebase may pause sign-in for a few minutes after many wrong tries.'
    },
    {
      id: 'online_status',
      title: 'Online / offline status',
      keys: ['online status', 'offline status', 'shows offline', 'show offline', 'showing offline', 'shows online', 'why offline', 'why online', 'account online', 'am i online', 'last seen', 'status online', 'two devices online', 'logged out other device'],
      answer:
        '**Online status:** an account counts as **online** while at least one device is logged in to it. Admins see this in the Admin Panel.\n' +
        '• JB HUB allows **one active login per account**: logging in on a second device signs the first one out for safety (**Logged Out For Safety**), and the account stays **online** because the new device is online.\n' +
        '• It goes **offline** only when the last device logs out, closes the page, refreshes or loses its connection.\n' +
        '• If a status looks wrong, the admin can reload the Admin Panel; a lost connection is cleaned up by the server within about a minute.'
    },
    {
      id: 'err_signup',
      title: 'Sign-up errors',
      keys: ['username already exists', 'username exists', 'username taken', 'email already exists', 'email already', 'already exists', 'passwords do not match', 'password mismatch', 'password too short', 'at least 6', 'weak password', 'age must be', 'account protection', 'username rules', 'username must', 'cannot contain', 'sign up error', 'signup error', "cant sign up", "can't sign up", "cant create account", "can't create account", 'valid email', 'select male or female', 'date of birth required'],
      answer:
        'Sign-up messages and what to do:\n' +
        '• **Username already exists / was just taken** – choose another username\n' +
        '• **Username must be at least 3 characters** and cannot contain **@ . # $ [ ] /**\n' +
        '• **An account with this email already exists** – press Login instead (or **Forgot password?**)\n' +
        '• **Password must be at least 6 characters / Passwords do not match** – retype both\n' +
        '• **Please enter your Date of Birth / Select Male or Female** – fill every field\n' +
        '• **Account Protection: You must be at least 5 years old to create an account** – the date of birth looks wrong, re-check it\n' +
        '• **Please complete the human verification test** – tick **Verify as human** and solve the sum'
    },
    {
      id: 'err_verify',
      title: 'Email verification problems',
      keys: ['not receiving', 'not receiving email', 'receive email', 'receiving verification', 'verification email', 'verification email not', 'email not received', 'not receiving verification email', 'cant receive', 'did not get', 'verification link', 'verification not working', 'not received email', 'didnt get email', "didn't get email", 'did not receive', 'no email', 'resend', 'resend link', 'link expired', 'session expired', 'not confirmed verification', 'too many attempts', 'too many requests', 'verification failed', 'email not coming', 'spam', 'wait before resending', 'verified my email', 'not getting email'],
      answer:
        'Verification email problems:\n' +
        '• Check **Spam/Junk** and make sure you typed the right email.\n' +
        '• Open the link, return to JB HUB and press **I\'ve verified my email** (it also re-checks every few seconds).\n' +
        '• **Firebase has not confirmed verification yet** – the link has not been opened yet; open it, then try again.\n' +
        '• Press **Resend link** for a new one. If it says **Please wait Ns**, wait for the timer.\n' +
        '• **Too many attempts / link already sent recently** – wait a few minutes.\n' +
        '• **Session expired. Please sign up again.** – start the sign-up form again.'
    },
    {
      id: 'err_google',
      title: 'Google sign-in problems',
      keys: ['google error', 'google login', 'google not working', 'google popup', 'popup blocked', 'pop-up', 'google sign-in', 'google sign in', 'google cancelled', 'unauthorised domain', 'unauthorized domain', 'not authorised', 'local file', 'google login failed', 'google session'],
      answer:
        '• **Google pop-up blocked** – allow pop-ups for the site and try again.\n' +
        '• **Google sign-in was cancelled** – the pop-up was closed before finishing.\n' +
        '• **Google account has no verified email** – use a Google account with a verified email.\n' +
        '• **Google session expired** – start Continue with Google again.\n' +
        '• **This domain is not authorised / needs http(s), not a local file** – open the official website link instead of the file; the site owner (**' + SITE.email + '**) must also authorise the domain in Firebase.\n' +
        'First time with Google? You will choose a username, date of birth and gender to finish.'
    },
    {
      id: 'err_chat',
      title: 'Chat errors',
      keys: ['chat message not sending', 'chat not sending', 'messages not sending', 'message not send', 'not sending', 'cant send', 'cannot send', 'unable to send', 'please wait', 'wait before sending', "cant send message", "can't send message", 'message not sending', 'message cannot be empty', 'message too long', 'character limit', 'max length', 'chat error', 'chat not working', 'chat limit', 'send message'],
      answer:
        'Chat rules behind the errors:\n' +
        '• **Please wait Ns before sending another message** – there is a **5 second cooldown**.\n' +
        '• **Message cannot be empty** – type something first.\n' +
        '• Messages are limited to **500 characters**.\n' +
        '• **No Internet / Cant connect to server** – chat needs a connection.\n' +
        'Also, all chat messages clear automatically every **24 hours**.'
    },
    {
      id: 'err_save',
      title: 'Cannot save (notes, bugs, scores)',
      keys: ['could not save', "cant save", "can't save", 'not saving', 'note not saving', 'title and text', 'title and description', 'cannot be empty', 'leaderboard blocked', 'could not save score', 'bug not submitting', 'submit not working'],
      answer:
        '• **Title and text cannot be empty** (Notes) / **Title and description cannot be empty** (Bug & Suggest) – fill in both boxes.\n' +
        '• Nothing saves when you see **No Internet** or **Cant connect to server** – restore the connection and try again.\n' +
        '• **Could not save score / leaderboard blocked** – the database refused or could not be reached. Refresh and play again; if it keeps happening, report it in Bug & Suggest or email **' + SITE.email + '**.'
    },
    {
      id: 'err_limit',
      title: 'Daily update limit',
      keys: ['daily limit', 'daily limit reached', 'update limit', 'only 2 times', "cant update account", "can't update account", 'update account error', 'try again tomorrow', 'limit reached', 'account update limit'],
      answer: '**Daily limit reached** means you already updated your account **2 times today**. The limit resets the next day. Account changes also need your **current password**, so a wrong password will block the save too.'
    },

    /* ====== ROUND 2: more website questions ====== */
    {
      id: 'bug_status',
      title: 'Bug report status & replies',
      keys: ['pending', 'in progress', 'solved', 'bug report', 'report', 'bug', 'pending bug', 'pending report', 'solved bug', 'solved report', 'what is pending', 'what does pending mean', 'what does solved mean', 'what does in progress mean', 'bug status', 'status of bug', 'bug report status', 'admin reply', 'reply', 'replied', 'delete bug', 'delete my report', 'my bug', 'my report', 'my suggestion', 'bug solved', 'unsolved', 'no reply', 'when will admin reply'],
      answer:
        'Every **Bug & Suggest** report has a **status**: **Pending** (unsolved), **In Progress** (being worked on) or **Solved**. When an admin answers you will see an **Admin Reply** under your report, and you can delete your own report.\n' +
        'Replies take as long as the admin needs; for something urgent email **' + SITE.email + '**.'
    },
    {
      id: 'one_device',
      title: 'Logged Out For Safety (another device)',
      keys: ['another device', 'other device', 'two devices', 'multiple devices', 'logged out automatically', 'logged out suddenly', 'logged out for safety', 'logged out', 'signed out', 'kicked out', 'session signed out', 'same account two', 'logged in elsewhere', 'login on another phone', 'single login', 'one device', 'why logged out'],
      answer:
        '**Logged Out For Safety** appears when your account was logged in on **another device**. JB HUB allows **one active session per account**, so the older session is signed out automatically. Press **OK, Back to Login** to continue.\n' +
        'If it was not you, **change your password immediately**.'
    },
    {
      id: 'refresh_logout',
      title: 'Refresh / leaving the page',
      keys: ['refresh', 'reload', 'refresh page', 'reload page', 'after refresh', 'leave page', 'leaving page', 'close tab', 'close browser', 'back button', 'stay logged in', 'keep me logged in', 'remember me', 'auto login', 'session ended', 'terminate session', 'warning leave', 'leave site', 'are you sure you want to leave', 'logged out after refresh', 'refreshed', 'i refreshed', 'refreshed and got logged out', 'refreshed and logged out', 'reloaded', 'logged out after reload', 'lost my note', 'lost progress', 'progress lost', 'game progress lost'],
      answer:
        'Refreshing or leaving the page **ends your JB HUB session** – the browser even shows a warning first. After a refresh you must **log in again**, and anything temporary (an unsaved note in the box, a game in progress) is lost.\n' +
        'Saved notes, scores and your account stay safe in the cloud.\n' +
        'Tip: tick **Save this account on this device** when you log in, and next time you can pick your account from a list instead of typing your username.'
    },
    {
      id: 'username_rules',
      title: 'Username rules',
      keys: ['username rules', 'username rule', 'username format', 'username allowed', 'username characters', 'choose username', 'what username', 'username length', 'special characters', 'symbols', 'username min', 'good username', 'username ideas'],
      answer:
        'A username must be **3 to 20 characters**, **unique**, and may only contain **letters, numbers, spaces, _ and -**. It is what other people see in **Global Chat** and on the **Leaderboards**, so pick one you like.\n' +
        'You can change it later in **Account** (each account update counts toward the 2-per-day limit).'
    },
    {
      id: 'multiple_accounts',
      title: 'Multiple accounts',
      keys: ['two accounts', 'multiple accounts', 'second account', 'another account', 'same email two', 'more than one account', 'many accounts', 'switch account', 'change account', 'different account'],
      answer:
        'You get **one account per email**, and every **username must be unique**. For a second account use a different email and username. To switch accounts, press **Logout** in the ⋮ menu and log in with the other one (accounts you saved on this device appear in the **Choose an account** list).\n' +
        'Remember: an account can be active on **only one device at a time**.'
    },
    {
      id: 'account_dob',
      title: 'Date of birth & gender',
      keys: ['why dob', 'why date of birth', 'why gender', 'why do you ask age', 'age limit', 'age requirement', 'minimum age', 'how old', 'age restriction', 'too young', 'dob wrong', 'birthday'],
      answer: 'Sign-up asks for your **date of birth** and **gender** (Male or Female) as part of your profile, and there is a basic age check – you will see **Account Protection: You must be at least 5 years old to create an account** if the date looks wrong. You can edit both later in **Account**.'
    },
    {
      id: 'privacy',
      title: 'Privacy & your data',
      keys: ['privacy', 'privacy policy', 'terms', 'terms and conditions', 'cookies', 'personal data', 'my data', 'data collected', 'what data', 'who can see', 'see my notes', 'see my password', 'admin see', 'is my data safe', 'are my passwords safe', 'password safe', 'store password', 'delete my data', 'gdpr'],
      answer:
        'JB HUB stores your **account details, notes, chat messages and scores** in the **Firebase** cloud database, and keeps small settings (performance options, best scores) in **your browser**. Other users cannot read your notes, but the site **admins have management tools**, so do not save very sensitive things in notes. Passwords of protected accounts are verified by **Firebase Authentication** and are not stored in the database, so admins cannot see them.\n' +
        'You can erase your account and notes any time from **Account → Danger Zone**. I do not have a formal privacy policy to quote – for questions email **' + SITE.email + '**.'
    },
    {
      id: 'browser',
      title: 'Browsers & devices',
      keys: ['browser', 'chrome', 'firefox', 'safari', 'edge', 'opera', 'which browser', 'best browser', 'supported browser', 'compatible', 'compatibility', 'old phone', 'windows', 'mac', 'linux', 'laptop', 'ipad'],
      answer:
        'JB HUB is a website, so it runs in any modern, up-to-date browser (Chrome, Edge, Firefox, Safari) on phone, tablet or PC. You need an **internet connection**, and you should open the official link (' + SITE.url + ') instead of a saved file – otherwise Google login will not work.\n' +
        'If it feels slow, try the options in **Settings**.'
    },
    {
      id: 'offline_use',
      title: 'Using JB HUB offline',
      keys: ['play offline', 'without internet', 'offline mode', 'use offline', 'work offline', 'no wifi', 'without wifi', 'no data'],
      answer: 'JB HUB needs the internet to log in and to save notes, chat, bug reports and scores – offline you will see **No Internet**. I (JB AI) keep working once the page has loaded, because I run inside your browser.'
    },
    {
      id: 'multiplayer',
      title: 'Multiplayer / playing with friends',
      keys: ['multiplayer', 'multi player', 'play with friends', 'play together', 'two player', '2 player', 'versus', 'battle friends', 'compete', 'challenge friend'],
      answer: 'All 11 arcade games are **single-player**. You compete with others through the **Leaderboards** (top 10 per game) and can talk to them in **Global Chat**.'
    },
    {
      id: 'tips',
      title: 'Game tips & recommendations',
      keys: ['tips', 'tricks', 'how to win', 'high score tips', 'strategy', 'best game', 'hardest game', 'easiest game', 'which game', 'recommend game', 'suggest game', 'bored', "im bored", "i'm bored", 'what should i play', 'favourite game', 'favorite game'],
      answer:
        '**Quick tips:**\n' +
        '• **Cyber Snake** – plan your path and keep away from walls; speed rises every 5 foods\n' +
        '• **Memory Matrix** – remember card positions; fewer moves = higher score\n' +
        '• **Cyber Flap** – short, steady taps\n' +
        '• **Brick Breaker** – hit the armoured top bricks early, keep the paddle under the ball and watch the red line\n' +
        '• **2048** – keep your biggest tile in one corner and plan around the stone blocks\n' +
        '• **Glitch Hunter** – on PC use the number keys for speed\n' +
        '• **Neon Dodger** – stay near the middle so you can dodge both ways\n' +
        '• **Space Invaders** – keep moving while you fire and shoot the lowest aliens first\n' +
        '• **Cyber Runner** – jump a little early, and duck (do not jump) under drones\n' +
        '• **Stack Tower** – wait for the block to line up; perfect drops keep it wide\n' +
        '• **Neon Racer** – look at the next row, not the car in front of you\n' +
        'Not sure where to start? Try **Cyber Snake** or **2048** first. Press **P** any time to pause.'
    },
    {
      id: 'jb_meaning',
      title: 'What does JB mean',
      keys: ['what does jb mean', 'jb stand for', 'jb meaning', 'full form', 'full form of jb', 'meaning of jb hub', 'meaning of jb', 'why jb hub', 'name of the site', 'site name'],
      answer: '**JB HUB** is the name of this platform – a Cloud Workspace and Cyber Arcade created by **Johan Biju**.'
    },
    {
      id: 'status_page',
      title: 'Notice page (status page)',
      keys: ['notice page', 'status page', 'status.html', 'redirected', 'why redirected', 'redirect page', 'sent to another page', 'notice screen', 'information page', 'why am i on this page', 'what is this page', 'status screen', 'alert page', 'message page', 'warning page', 'error page', 'different page opened'],
      answer:
        'When something stops you from using JB HUB, you are taken to a clear **notice page** instead of a broken screen. It appears for:\n' +
        '• **Server Shutdown** – the admin closed the site for a while\n' +
        '• **Account Suspended** – a ban, with reason and time left\n' +
        '• **Logged Out For Safety** – your account was opened on another device\n' +
        '• **Account not found** – the account was removed or renamed\n' +
        'The page only shows plain text, loads nothing from other websites and has one button back to the login page. Ask me about any of these for details.'
    },
    {
      id: 'shutdown',
      title: 'Server Shutdown',
      keys: ['shutdown', 'shut down', 'server shutdown', 'server down', 'site down', 'website down', 'website not opening', 'site not opening', 'not opening', 'closed', 'temporarily closed', 'back soon', 'when will it open', 'when will site open', 'server off', 'server is off', 'turned off', 'admin closed the site', 'cant login shutdown', 'shutdown message'],
      answer:
        'A **Server Shutdown** means an admin closed JB HUB for everyone except admins (for updates, fixes or emergencies). You are taken to the notice page that says **Server shutdown** and, if the admin wrote one, shows a **message from the admin**.\n' +
        '• Nothing is wrong with your account, device or internet.\n' +
        '• Your notes, scores and account are safe.\n' +
        '• Come back later and press **Try again**; when the admin switches the server back on you can log in as usual.\n' +
        'If it lasts very long, email the owner at **' + SITE.email + '**.'
    },
    {
      id: 'members_list',
      title: 'Seeing members / who is online',
      keys: ['member list', 'members list', 'see members', 'view members', 'list of members', 'all members', 'user list', 'users list', 'see users', 'see other users', 'who is online', 'who is offline', 'online members', 'offline members', 'online users', 'how many online', 'how many members', 'how many users', 'show members', 'members online', 'online offline list', 'find a user', 'search user', 'search member'],
      answer:
        'Regular members **cannot** see a list of other accounts – this protects everyone\'s privacy (in **Global Chat** you can see who is writing).\n' +
        '• **Admins** see all members, with online / offline status, in the **Admin Panel**.\n' +
        '• A **sub admin** can be given the **View members online / offline** permission: they get a **Members** list in their Moderator Panel with a search box and an **ONLINE / OFFLINE** badge – and nothing else (no emails, birthdays or other private details).'
    },
    {
      id: 'site_names',
      title: 'JB HUB / jbhub / JBHUB (same site) and the official link',
      keys: ['jbhub or jb hub', 'jb hub or jbhub', 'difference between jbhub', 'same site', 'is jbhub same', 'spelling of jb hub', 'how to spell jb hub', 'jbhub official', 'official website', 'real website', 'fake website', 'is this official', 'original site', 'official site', 'official link', 'correct link', 'correct url', 'scam', 'is it safe link', 'phishing', 'copy site', 'clone'],
      answer:
        '**JB HUB**, **jbhub** and **JBHUB** (capital or small letters, with or without a space) all mean the **same website**.\n' +
        'The official address is **' + SITE.url + '**. Only log in on that link – a look-alike address could be a fake page. JB HUB will never ask you to send your password by message or email.'
    },
    {
      id: 'find_google',
      title: 'Finding JB HUB on Google',
      keys: ['google search', 'search on google', 'find on google', 'find jb hub', 'how to find website', 'not showing in google', 'indexed', 'google index', 'seo', 'search engine', 'bing', 'search result', 'cant find website', 'how to open website', 'website name', 'what to search', 'how to search jb hub'],
      answer:
        'Search Google for **JB HUB**, **jbhub** or **JBHUB** – any spelling works – or open the link **' + SITE.url + '** directly.\n' +
        'A new or updated website can take days or even weeks to show up in search results, but the direct link always works. Tip: bookmark it or add it to your home screen.'
    },
    {
      id: 'ai_typos',
      title: 'JB AI and spelling mistakes / languages',
      keys: ['spelling mistake', 'spelling mistakes', 'spelling', 'typo', 'typos', 'misspell', 'misspelled', 'wrong spelling', 'i typed wrong', 'cant spell', 'bad spelling', 'grammar', 'broken english', 'hinglish', 'manglish', 'malayalam', 'hindi', 'tamil', 'language', 'languages', 'english only', 'which language', 'speak hindi', 'speak malayalam'],
      answer:
        'You do not need perfect spelling. I fix typos (**"pasword"**, **"leaderbord"**, **"jbhab"**), short forms (**"pls"**, **"hw"**, **"wat"**), joined or split words (**"signup"** = **"sign up"**, **"jb hub"** = **"jbhub"**) and a few **Hinglish / Manglish** words (**"kya"**, **"kaise"**, **"evide"**, **"engane"**).\n' +
        'If I still do not understand, I suggest the topics that look closest. The JB HUB website itself is in **English**.'
    },
    {
      id: 'min_age',
      title: 'Minimum age',
      keys: ['minimum age', 'age limit', 'how old', 'age requirement', 'age 5', 'below 5', 'under 5', 'kids', 'children', 'child', 'small kids', 'underage', 'too young', 'age restriction', 'age to join', 'who can join', 'can kids use', 'can children join'],
      answer:
        'You need to be at least **5 years old** to create a JB HUB account. The **date of birth** you enter at sign-up (and when editing your profile) is checked, and an invalid or too-recent date is refused. Your date of birth and gender are **private** – only you and the admins can see them.'
    },
    {
      id: 'login_locks',
      title: 'Login locks / too many wrong tries',
      keys: ['account locked', 'locked out', 'too many attempts', 'too many tries', '10 wrong', 'wrong password many times', 'device locked', 'network locked', 'login lock', 'locked', 'lock', 'try again later', 'blocked login', 'captcha after wrong', 'this device is locked', 'this network is locked', 'how long is the lock', 'lock time', 'unlock account'],
      answer:
        'To stop password guessing, JB HUB protects logins in three steps:\n' +
        '• After **more than 3 wrong tries** a **captcha** (a small puzzle) appears.\n' +
        '• After **10 wrong tries** the **device** can be locked for up to **1 day**, and the **network** (Wi-Fi / data) for up to **1 hour**.\n' +
        '• The **account** itself can be locked until you **reset your password** with the email link (**Forgot password**) – a lock also expires by itself after a while.\n' +
        'Tip: if you are not sure of the password, use **Forgot password** instead of guessing.'
    },
    {
      id: 'vpn_extension',
      title: 'VPN / ad-blocker / security check problems',
      keys: ['vpn', 'proxy', 'adblock', 'ad blocker', 'adblocker', 'extension', 'extensions', 'security check', 'could not verify browser', 'verify your browser', 'app check', 'recaptcha', 'cant connect', 'cant connect to server', 'brave shield', 'privacy extension', 'firewall', 'connection blocked', 'blocked by extension', 'school wifi', 'office wifi'],
      answer:
        'Some **VPNs, proxies, ad blockers, privacy extensions, strict browser shields or school / office networks** can block the **security check** or the connection to the server. You may then see **"Can\'t connect"** or **"security check could not verify your browser"**.\n' +
        'Try this: 1) turn the VPN / blocker off for JB HUB, 2) open it in a normal (non-private) window, 3) refresh, 4) switch between Wi-Fi and mobile data, 5) update your browser. Still stuck? Email **' + SITE.email + '** with a screenshot.'
    },
    {
      id: 'clear_cache',
      title: 'Old version / clear cache / hard refresh',
      keys: ['clear cache', 'clear cookies', 'hard refresh', 'old version', 'not updating', 'update not showing', 'changes not showing', 'same old page', 'ctrl f5', 'ctrl shift r', 'refresh cache', 'cached', 'site data', 'clear site data', 'cache problem', 'new feature not showing', 'still old', 'page not updated'],
      answer:
        'If JB HUB looks old or a new feature does not show, your browser may be keeping an old copy:\n' +
        '• **PC:** press **Ctrl + Shift + R** (or **Ctrl + F5**) for a hard refresh.\n' +
        '• **Phone:** close the tab and open the link again; if needed clear this site\'s data in the browser settings (your account is in the cloud, so you will not lose it – just log in again).\n' +
        'JB HUB normally updates by itself within moments of a new version.'
    },
    {
      id: 'report_user',
      title: 'Reporting a user / abuse',
      keys: ['report user', 'report a user', 'report someone', 'abuse', 'abusive', 'harass', 'harassment', 'bully', 'bullying', 'spam user', 'bad words', 'offensive', 'inappropriate', 'someone is disturbing', 'complain', 'complaint', 'user is rude', 'rude user', 'hate', 'threat', 'fake account', 'impersonate'],
      answer:
        'If someone breaks the rules, tell us:\n' +
        '• Open **Bug & Suggest**, write the person\'s **username** and what happened (what they said or did, and when), then send it – admins read every report.\n' +
        '• Or email the owner at **' + SITE.email + '**.\n' +
        'Admins and chat moderators can delete messages and ban accounts. Never share your password with anyone, even if they say they are an admin.'
    },
    {
      id: 'about_page',
      title: 'About Us page',
      keys: ['about us', 'about us page', 'about page', 'special thanks', 'credits', 'about us html', 'info page', 'what is inside jb hub', 'everything inside', 'full details page', 'more details page'],
      answer:
        'The **About Us** page explains everything inside JB HUB – cloud notes, the 11-game Cyber Arcade, JB TV, JB GUARD, graphics modes and security – and has a button to log in. Inside your account you can also open **About** from the **⋮ menu** (it includes the rules and **Special Thanks**). JB AI (me) is available on that page too.'
    },
    {
      id: 'device_storage',
      title: 'What is stored on my device',
      keys: ['what is stored on my device', 'local storage', 'cookies', 'browser storage', 'stored in browser', 'saved on device', 'data on my phone', 'what do you store', 'do you use cookies', 'tracking', 'track me', 'tracker', 'ip address', 'my ip', 'data collected', 'what data', 'personal data', 'data safe'],
      answer:
        '**On your device** JB HUB keeps only small things: the **saved accounts** list (usernames), an optional **saved password** (encrypted on your device), your **graphics mode**, and wrong-password counters for the device lock.\n' +
        '**In the cloud** it keeps your account details, notes, scores and chat. Your password is handled by Firebase Authentication and is never stored in the JB HUB database, and a network lock uses only a one-way **hash** of your IP that expires. JB HUB shows **no ads**.'
    },
    {
      id: 'theme',
      title: 'Look and theme',
      keys: ['dark mode', 'light mode', 'theme', 'themes', 'neon design', 'wallpaper', 'background colour', 'change theme', 'white mode', 'night mode', 'change design', 'change look'],
      answer:
        'JB HUB uses a **dark neon glass** design (purple, pink and blue). It has no separate light mode. You can make it lighter or fancier with the **graphics mode** in **Settings** (Low, Medium, High, Ultra), and you can colour words inside your notes.'
    },
    {
      id: 'whats_new',
      title: 'What is new',
      keys: ['what is new', 'whats new', 'new features', 'new update', 'latest update', 'latest version', 'changelog', 'recent changes', 'recently added', 'new things', 'update log', 'any updates'],
      answer:
        '**Recent additions to JB HUB:**\n' +
        '• **Sub Admins** – limited moderators with a Moderator Panel (chat, bug reports, notifications, members list, short bans)\n' +
        '• A clean **notice page** for shutdowns, bans and safety logouts\n' +
        '• **JB AI** now fixes spelling mistakes and works on the About page too\n' +
        '• **Install as an app**, a **keyboard shortcuts** list (press ?), an **offline / back-online** bar and a **Caps Lock** warning\n' +
        '• A friendly **404 page** that helps you find your way back\n' +
        'Ask me about any of them.'
    },


    {
      id: 'install_app',
      title: 'Install JB HUB as an app',
      keys: ['install', 'install app', 'install jb hub', 'add to home screen', 'home screen', 'app version', 'pwa', 'download app', 'is there an app', 'can i install', 'shortcut on phone', 'app icon', 'make it an app', 'open like an app', 'play store', 'app store', 'apk', 'ios app', 'android app', 'is there an app', 'download'],
      answer:
        'JB HUB can be installed like an app – with no store and no download size:\n' +
        '• **Android, PC (Chrome / Edge):** tap the **Install** button that appears at the bottom-left, or open the browser menu and choose **Install app**.\n' +
        '• **iPhone / iPad (Safari):** tap **Share**, then **Add to Home Screen**.\n' +
        'It then opens in its own window with the JB HUB icon. Your account and data stay the same.'
    },
    {
      id: 'shortcuts',
      title: 'Keyboard shortcuts',
      keys: ['keyboard shortcuts', 'shortcut', 'shortcuts', 'hotkeys', 'hot keys', 'press g', 'faster navigation', 'navigate with keyboard', 'key to open notes', 'keyboard', 'keys to switch tab', 'question mark key'],
      answer:
        'On a computer, press **G** and then a letter to jump between sections (it does not work while you type or play a game):\n' +
        '• **G N** Notes • **G C** Global Chat • **G A** Cyber Arcade • **G B** Bug & Suggest\n' +
        '• **G L** Leaderboard • **G T** Tools • **G R** Admin Message • **G U** Account • **G I** About Us\n' +
        'Press **?** to see this list on screen, and **Esc** to close it.'
    },
    {
      id: 'offline_banner',
      title: 'Offline / back online banner',
      keys: ['you are offline', 'offline banner', 'red bar', 'red bar at top', 'no internet banner', 'back online', 'internet lost', 'connection lost banner', 'green bar', 'offline message', 'went offline', 'wifi dropped'],
      answer:
        'A **red bar** at the top means your device lost its internet connection. JB HUB reconnects by itself – you do not need to refresh. When the connection returns, a short **green "You are back online"** bar appears. Anything you typed stays on the page; check Wi-Fi or mobile data if the red bar stays for long.'
    },
    {
      id: 'caps_lock',
      title: 'Caps Lock warning',
      keys: ['caps lock', 'capslock', 'caps lock warning', 'password capital letters', 'password case', 'uppercase password', 'orange warning password', 'password case sensitive', 'capital letters in password'],
      answer:
        'Passwords are **case-sensitive** (**A** is not **a**). If **Caps Lock** is on while you type, a **Caps Lock warning** appears (one warning only) so you do not get "wrong password" by mistake. Turn Caps Lock off and try again.'
    },
    {
      id: 'report_security',
      title: 'Reporting a security problem',
      keys: ['security bug', 'vulnerability', 'security issue', 'security report', 'responsible disclosure', 'found a flaw', 'security hole', 'security contact', 'report vulnerability', 'found a loophole', 'exploit', 'found a vulnerability', 'report security', 'data leak'],
      answer:
        'Thank you for helping keep JB HUB safe! Please send security problems **privately** to **' + SITE.email + '**. Write what you found, the steps to repeat it and your username – and please do **not** post it in public chat or share it with others first.'
    },
    {
      id: 'not_found_404',
      title: 'Page not found (404)',
      keys: ['404', 'page not found', 'page does not exist', 'not found page', 'error 404', 'broken link', 'link not working', 'old link', 'this page does not exist'],
      answer:
        'The **404 "This page does not exist"** page means the link is old or mistyped – nothing is wrong with your account. Use **Go to JB HUB** on that page, or open **' + SITE.url + '** directly.'
    },

    {
      id: 'main_site',
      title: 'Main site (jbnet)',
      keys: ['main site', 'main website', 'jbnet', 'jb net', 'jbnet.dpdns.org', 'parent site', 'home site', 'other website', 'main page', 'owner website', 'johan biju website', 'official main site'],
      answer:
        'JB HUB lives at **' + SITE.url + '**. The **main site** is at **https://jbnet.dpdns.org/** – you will find a link to it at the bottom of the login page and the About page.'
    },

  ];

  const GREETINGS = ['hi', 'hello', 'hey', 'hii', 'hiii', 'heyy', 'hlo', 'hola', 'howdy', 'yo', 'sup', 'good morning', 'good evening', 'good afternoon', 'good day', 'namaste', 'namaskaram', 'vanakkam', 'hai', 'hii there', 'hey there', 'hello there', 'good evening jb ai', 'salaam', 'salam', 'sat sri akal', 'hola amigo'];
  const THANKS = ['nice', 'great', 'cool', 'awesome', 'ok', 'okay', 'fine', 'perfect', 'good', 'super', 'wow', 'got it', 'understood', 'k', 'oh', 'ohh', 'i see', 'alright'];
  const BYES = ['bye', 'bye bye', 'goodbye', 'see you', 'see ya', 'cya', 'good night', 'take care', 'ok bye', 'gn', 'tata'];
  const FILLER = new Set(['jbhub', 'jb', 'ai', 'jbai', 'bro', 'buddy', 'friend', 'there', 'sir', 'mam', 'bot', 'assistant', 'dear', 'hub', 'all', 'everyone']);

  const SUGGESTIONS = ['What is JB HUB?', 'Where is the menu?', 'Tell me the features', 'Why do I get an error?', 'List the games', 'How do I sign up?', 'Fix lag', 'Contact the owner', 'Who made this?', 'What is a Sub Admin?', 'Why am I banned?', 'What is new', 'Login locks', 'Is JB HUB free?'];

  /* ---------------- 2. THE "AI" (smart matching) ---------------- */
  const STOP = new Set(['the', 'a', 'an', 'is', 'are', 'to', 'of', 'in', 'on', 'for', 'and', 'or', 'do', 'does', 'i', 'me', 'my', 'you', 'your', 'can', 'how', 'what', 'where', 'when', 'why', 'it', 'this', 'that', 'with', 'about', 'please', 'tell', 'there', 'any', 'have', 'has', 'be', 'at', 'from', 'get', 'am', 'im', 'was', 'will', 'would', 'could', 'should', 'so', 'if', 'then', 'its', 'we', 'us', 'our', 'they', 'them', 'he', 'she', 'his', 'her', 'did', 'been', 'being', 'just', 'some', 'want', 'know', 'need', 'like', 'very', 'really', 'also']);

  // texting shortcuts -> normal words
  const SLANG = {
    u: 'you', ur: 'your', r: 'are', y: 'why', pls: 'please', plz: 'please', plss: 'please', pleas: 'please',
    wat: 'what', wht: 'what', hw: 'how', abt: 'about', wen: 'when', wer: 'where', whr: 'where',
    wats: 'what is', whats: 'what is', "what's": 'what is', hows: 'how is', "how's": 'how is', "where's": 'where is', wheres: 'where is', "who's": 'who is',
    bcz: 'because', coz: 'because', cuz: 'because', msg: 'message', msgs: 'messages',
    acc: 'account', acct: 'account', accnt: 'account', pwd: 'password', passwd: 'password', pswd: 'password', paswrd: 'password',
    usrname: 'username', uname: 'username', lgin: 'login', logn: 'login',
    gm: 'good morning', dis: 'this', dat: 'that', tht: 'that', wid: 'with',
    lb: 'leaderboard', gms: 'games', admn: 'admin', hlp: 'help', nd: 'and', n: 'and', dont: "don't", doesnt: "doesn't", didnt: "didn't", cant: "can't", wont: "won't"
  };


  // ---- extra spelling help: common misspellings (wrong=right, _ means a space) ----
  const MISSPELL = {};
  ('jbhab=jbhub jbhubb=jbhub jbhup=jbhub jbhob=jbhub jbhb=jbhub jbhubs=jbhub jbhubwebsite=jbhub_website jbhubgames=jbhub_games jbhubnotes=jbhub_notes jbhublogin=jbhub_login jbhubchat=jbhub_chat ' +
   'helo=hello hllo=hello hellow=hello hullo=hello helloo=hello heloo=hello heyyy=hey hey=hey ' +
   'thnks=thanks thanx=thanks thankyou=thank_you thanku=thank_you tnx=thanks thnx=thanks thanq=thank_you ' +
   'acount=account accout=account acconut=account accaunt=account accunt=account acoount=account acouts=accounts ' +
   'loign=login lgoin=login logn=login loggin=login logim=login lonin=login logiin=login logins=login signin=login sigin=login sinin=login ' +
   'logot=logout lougout=logout logoutt=logout logou=logout signout=logout ' +
   'singup=signup sinup=signup sigup=signup signp=signup signu=signup sginup=signup regester=register registor=register registar=register regstration=registration rejister=register registr=register ' +
   'pasword=password passwrod=password passsword=password paswrd=password passwrd=password pasward=password passward=password pssword=password psword=password paswd=password passwor=password psswrd=password pasw0rd=password ' +
   'usernam=username usrname=username usernme=username usrnm=username ' +
   'emial=email emal=email emailid=email_id gmial=gmail gmal=gmail gmaill=gmail mial=mail ' +
   'verfication=verification verifcation=verification verificaton=verification verifiction=verification verifaction=verification verifiy=verify verfy=verify vrify=verify verifed=verified veryfy=verify ' +
   'forgt=forgot forgoten=forgot forgott=forgot forgat=forgot frogot=forgot forgetten=forgot forgotton=forgot ' +
   'resset=reset reseet=reset resett=reset ' +
   'leaderbord=leaderboard leadrboard=leaderboard ledaerboard=leaderboard leaderbourd=leaderboard leaderbaord=leaderboard lederboard=leaderboard leaderboar=leaderboard leadboard=leaderboard liderboard=leaderboard ' +
   'gaems=games gamse=games gamez=games gams=games gmes=games gam=game gaem=game ' +
   'arcad=arcade arkade=arcade acade=arcade arcde=arcade arcaed=arcade ' +
   'snak=snake snek=snake snakee=snake memmory=memory memroy=memory memorie=memory flapy=flappy flappi=flappy flapi=flappy ' +
   'brekout=breakout breakut=breakout brik=brick doger=dodger dodgr=dodger invaderz=invaders invadrs=invaders runer=runner stck=stack racr=racer ' +
   'noets=notes notse=notes nots=notes noet=note notebok=notebook ' +
   'chta=chat chatt=chat caht=chat chats=chat ' +
   'mesage=message messege=message massage=message masage=message mssg=message mesg=message messeges=messages mesages=messages ' +
   'notifcation=notification notificaton=notification notifiction=notification notfication=notification notifaction=notification notifcations=notifications ' +
   'setings=settings settngs=settings settins=settings seting=setting setting=setting ' +
   'grafics=graphics graphix=graphics grphics=graphics grapics=graphics graphis=graphics ' +
   'eror=error errer=error erorr=error errror=error erro=error errors=error ' +
   'problm=problem proble=problem probelm=problem prblm=problem probem=problem problems=problem ' +
   'websit=website wesite=website webside=website websight=website webiste=website ' +
   'feture=feature featur=feature featres=features fetures=features featurs=features ' +
   'suspnded=suspended suspendd=suspended suspeded=suspended baned=banned bannd=banned bannad=banned bnned=banned ' +
   'shutdwon=shutdown shutdon=shutdown shutdoun=shutdown shuttdown=shutdown sutdown=shutdown shutdwn=shutdown ' +
   'maintanance=maintenance maintenence=maintenance maintainance=maintenance maintnance=maintenance maintaince=maintenance maintenace=maintenance ' +
   'adimn=admin addmin=admin amdin=admin admn=admin adming=admin admins=admin ' +
   'modrator=moderator moderater=moderator moderatr=moderator modarator=moderator moderatot=moderator ' +
   'subadmn=sub_admin subadimn=sub_admin subadmin=sub_admin subadmins=sub_admin ' +
   'delet=delete deleet=delete delte=delete deltee=delete deleat=delete ' +
   'creat=create craete=create chnage=change chage=change chnge=change ' +
   'downlod=download dowload=download donwload=download instal=install instll=install upadte=update updat=update ' +
   'wher=where wheer=where whre=where wehre=where whn=when whne=when hwo=how hou=how woh=who wy=why whay=why wich=which whihc=which wat=what whta=what waht=what ' +
   'ownr=owner owener=owner onwer=owner creater=creator craetor=creator creatr=creator ' +
   'contct=contact conact=contact contac=contact cantact=contact suport=support supprt=support ' +
   'plese=please peple=people poeple=people freind=friend frend=friend ' +
   'securty=security securtiy=security sekurity=security secuirty=security privcy=privacy privasy=privacy pivacy=privacy privet=private privte=private gaurd=guard ' +
   'chanel=channel chanell=channel chanels=channels channles=channels telivision=television ' +
   'brith=birth bithday=birthday birtday=birthday brithday=birthday gendr=gender gneder=gender ' +
   'captca=captcha chaptcha=captcha capcha=captcha captch=captcha capatcha=captcha ' +
   'googel=google gogle=google googl=google gooogle=google fone=phone phon=phone mobil=mobile mobille=mobile moblie=mobile ' +
   'browsr=browser brouser=browser browzer=browser crome=chrome slwo=slow laging=lagging ' +
   'refrsh=refresh refesh=refresh rfresh=refresh intenet=internet internt=internet inernet=internet interent=internet ' +
   'conect=connect connet=connect conection=connection connecton=connection netwrok=network netowrk=network sever=server servr=server serer=server ' +
   'availble=available avilable=available becouse=because becuase=because diffrent=different diferent=different diffrence=difference ' +
   'recieve=receive recive=receive unabel=unable acess=access acces=access workin=working workng=working wrng=wrong worng=wrong corect=correct corrct=correct ' +
   'langauge=language languge=language colur=color hilight=highlight highlite=highlight storge=storage storag=storage limt=limit limite=limit ' +
   'remeber=remember rember=remember profle=profile prfile=profile pictur=picture pcture=picture scor=score scroe=score socre=score pionts=points levl=level ' +
   'esay=easy abot=about abuot=about aboutt=about develper=developer devoloper=developer developr=developer firbase=firebase firebas=firebase ' +
   'whatsnew=what_is_new onlien=online onlne=online offlin=offline ofline=offline ofiline=offline ' +
   'tutorail=tutorial tutoral=tutorial instruction=instruction instrction=instruction explian=explain explaine=explain expain=explain ' +
   'bugg=bug bgu=bug sugestion=suggestion suggstion=suggestion sugest=suggest suggessions=suggestions ' +
   'sccore=score sore=score hihg=high hige=high lowest=lowest ' +
   'oppen=open opn=open clse=close closee=close ' +
   'sppeed=speed spede=speed fsat=fast fatser=faster ' +
   'cangeusername=change_username chnageusername=change_username').split(' ').forEach(function (p) {
    const i = p.indexOf('=');
    if (i > 0) MISSPELL[p.slice(0, i)] = p.slice(i + 1).replace(/_/g, ' ');
  });
  // texting shortcuts and common Hinglish / Manglish words -> English
  Object.assign(SLANG, {
    kya: 'what', kese: 'how', kaise: 'how', kaisa: 'how', kahan: 'where', kaha: 'where', kyun: 'why', kyu: 'why', kyon: 'why', kab: 'when', kon: 'who', kaun: 'who',
    kitna: 'how much', kitne: 'how many', mujhe: 'me', mera: 'my', meri: 'my', tera: 'your', apna: 'my', nahi: 'not', nahin: 'not', nhi: 'not', nai: 'not', haan: 'yes',
    hain: 'is', hai: 'is', bhai: 'bro', yaar: 'bro', batao: 'tell', btao: 'tell', bata: 'tell', khelna: 'play', khel: 'play', kholo: 'open', dikhao: 'show', banao: 'make', bnao: 'make', milega: 'get', sakta: 'can', sakte: 'can',
    enthanu: 'what is', enthaanu: 'what is', enthu: 'what', entha: 'what', evide: 'where', evideya: 'where', engane: 'how', enganeya: 'how', aaranu: 'who is', aaru: 'who', ethra: 'how much',
    ente: 'my', ninte: 'your', njan: 'i', nee: 'you', sheri: 'ok', ano: 'is', aano: 'is', illa: 'not', venam: 'want', cheyyam: 'do', cheyyan: 'do', cheyyuka: 'do',
    pliz: 'please', plzz: 'please', thx: 'thanks', ty: 'thanks', k: 'ok', kk: 'ok', ok: 'ok', idk: 'i do not know', imo: 'i think', btw: 'by the way', asap: 'as soon as possible',
    sgnup: 'signup', sgn: 'sign', lgn: 'login', nme: 'name', nam: 'name', frgt: 'forgot', fgt: 'forgot', ps: 'password', pw: 'password', pass: 'password', sn: 'sign', usr: 'user', usrs: 'users', gme: 'game', ntes: 'notes', nte: 'note',
    cn: 'can', cnt: "can't", hv: 'have', dnt: "don't", wnt: 'want', wanna: 'want to', gonna: 'going to', gotta: 'have to', lemme: 'let me', dunno: 'do not know', ya: 'you', yu: 'you', ur: 'your'
  });

  const COMMON = ('about above after again all also always and any are ask back bad because been before best better between big both but call can change check clear close come could create day did does doing done down each easy enter even every fast feel find first fix for forgot found free from game get give going good got great had has have help here home how into just keep know last later less let like little look made make many may more most much must name need never new next not now off old once only open other our out over own page part people play please problem put question read really right run said same save say see send set should show since slow some something soon still stop such take tell than thank that their them then there these they thing think this those time too try turn under until use used user very wait want was way well went were what when where which while who why will with without work would write wrong yes yet you your hello thanks bye sorry love joke funny live from country date today tomorrow phone mobile computer laptop mode dark light sound music video photo picture image color colour language english hindi malayalam tamil school college student teacher friend family money cheap price cost buy sell shop order delivery complete finish start begin end stop pause resume restart again once twice thrice many few lot lots whole half full empty open close lock unlock safe danger hidden secret public private').split(' ');

  const KEYWORDS = new Set();
  const CAND = new Set(COMMON);
  const KNOWN = new Set(COMMON);
  STOP.forEach(function (w) { CAND.add(w); KNOWN.add(w); });

  function norm(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9\s'-]/g, ' ').replace(/\s+/g, ' ').trim()
      .replace(/\bj ?-?b ?-?h ?-?[aou] ?-?b+s?\b/g, 'jbhub');   // "JB HUB", "j b h u b", "jb-hub", "jbhab" -> jbhub
  }

  // Levenshtein distance with adjacent-letter swaps counted as one typo
  function lev(a, b) {
    if (a === b) return 0;
    if (Math.abs(a.length - b.length) > 2) return 3;
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
    return dp[a.length][b.length];
  }

  // vocabulary = every word the knowledge base uses
  KNOWLEDGE.forEach(function (e) {
    norm(e.keys.join(' ') + ' ' + e.title).split(' ').forEach(function (w) {
      if (w.length >= 3) { CAND.add(w); KNOWN.add(w); KEYWORDS.add(w); }
    });
    norm(String(e.answer).replace(/\*\*/g, '')).split(' ').forEach(function (w) { if (w) KNOWN.add(w); });
  });
  GREETINGS.concat(THANKS, BYES).forEach(function (p) { norm(p).split(' ').forEach(function (w) { if (w.length >= 3) { CAND.add(w); KNOWN.add(w); } }); });
  Object.keys(MISSPELL).forEach(function (k) { KNOWN.delete(k); });
  const CAND_LIST = Array.from(CAND).filter(function (w) { return w.length >= 3 && /^[a-z]+$/.test(w); });

  // consonant skeleton: "pswrd" / "passwrd" / "pasword" all become "pswrd" (vowels dropped, repeats merged)
  function skeleton(w) { return w.replace(/[aeiouy]/g, '').replace(/(.)\1+/g, '$1'); }
  const SKEL = {};
  CAND_LIST.forEach(function (c) {
    if (c.length < 5) return;
    const k = c[0] + skeleton(c.slice(1));
    (SKEL[k] = SKEL[k] || []).push(c);
  });

  // Fix ONE word: texting shortcuts, known misspellings, joined words (mainmenu), and spelling mistakes (hapends -> happens)
  function correctWord(w) {
    if (Object.prototype.hasOwnProperty.call(MISSPELL, w)) return MISSPELL[w];
    if (Object.prototype.hasOwnProperty.call(SLANG, w)) return SLANG[w];
    if (w.length < 4 || KNOWN.has(w) || /[^a-z]/.test(w)) return w;
    if (w.length >= 6) {
      for (let i = 3; i <= w.length - 3; i++) {
        const a = w.slice(0, i), b = w.slice(i);
        if (CAND.has(a) && CAND.has(b)) return a + ' ' + b;
      }
    }
    const maxD = w.length <= 5 ? 1 : 2;
    let best = null, bestPen = 99;
    for (const c of CAND_LIST) {
      if (Math.abs(c.length - w.length) > maxD) continue;
      const d = lev(w, c);
      if (d > maxD) continue;
      const pen = d + (c[0] === w[0] ? 0 : 0.6) - (KEYWORDS.has(c) ? 0.05 : 0);
      if (pen <= maxD && pen < bestPen) { best = c; bestPen = pen; }
    }
    if (best) return best;
    if (w.length >= 4) {                       // last chance: same consonants (leaderbrd -> leaderboard)
      const arr = SKEL[w[0] + skeleton(w.slice(1))];
      if (arr && arr.length === 1 && Math.abs(arr[0].length - w.length) <= 4) return arr[0];
    }
    return w;
  }

  // Fix a whole (already normalised) question
  function fixQuery(q) {
    return norm(q.split(' ').map(function (w) {
      return correctWord(w.replace(/(.)\1{2,}/g, '$1$1'));
    }).join(' '));
  }

  function score(q, entry) {
    const all = q.split(' ');
    const words = all.filter(function (w) { return w && !STOP.has(w); });
    const wset = new Set(all);
    const cq = q.replace(/ /g, '');                                             // the question without spaces
    let total = 0;
    for (const key of entry.keys) {
      const k = norm(key);
      if (!k) continue;
      if (k.includes(' ')) {
        const kw = k.split(' ');
        const ck = k.replace(/ /g, '');
        if (q.includes(k)) total += 4 + kw.length;                              // exact phrase
        else if (kw.every(function (x) { return wset.has(x); })) total += 3 + kw.length; // same words, any order
        else if (ck.length >= 6 && cq.includes(ck)) total += 3 + kw.length;     // same letters, spaces differ ("leader board")
        continue;
      }
      let hit = false;
      for (const w of words) {
        if (w === k) { total += 3; hit = true; }
        else if (w.length > 3 && k.length > 3 && (w.startsWith(k) || k.startsWith(w))) { total += 2; hit = true; }
        else if (w.length > 4 && k.length > 4 && lev(w, k) <= 1) { total += 2; hit = true; } // typo tolerance
      }
      if (!hit && k.length >= 5 && cq.length > k.length && cq.includes(k)) total += 2;       // "sign up" = "signup"
    }
    // title in the query is a strong signal
    const tn = norm(entry.title);
    if (tn && q.includes(tn)) { const n = tn.split(' ').length; total += n === 1 ? 2 : 4 + 2 * n; }
    return total;
  }

  // rank every topic for a piece of text (checks the typed words AND the auto-corrected words)
  function rank(raw) {
    const o = norm(raw);
    const f = fixQuery(o);
    return KNOWLEDGE
      .map(function (e) { return { e: e, s: Math.max(score(o, e), score(f, e)) }; })
      .filter(function (x) { return x.s > 0; })
      .sort(function (a, b) { return b.s - a.s; });
  }

  const MIN_SCORE = 3;
  const MORE_RE = /^(more|tell me more|more info|more details|explain|explain more|explain it|elaborate|go on|continue|what else|anything else|next)$/;
  const AGAIN_RE = /^(again|repeat|say again|say that again|repeat that|once more)$/;
  const JOKES = [
    'Why did the gamer bring a ladder? To reach the high score!',
    'Why was the computer cold? It left its Windows open!',
    'Why do programmers prefer dark mode? Because light attracts bugs!',
    'Why did the snake win the arcade? It always knew how to grow!',
    'What do you call a sleeping bull in the arcade? A bulldozer... of high scores!'
  ];

  const state = { name: '', ranked: [], shown: new Set(), lastText: '', joke: 0 };

  function combine(list) {
    return list.map(function (e) { return '**' + e.title + '**\n' + e.answer; }).join('\n\n');
  }

  function fallback() {
    return {
      text: "Sorry, I don't have details about that yet. Try different words, or ask about the **menu, features, games, login/sign-up, errors, chat, notes, leaderboard, account, settings** or **who made JB HUB**.\n" +
        'For anything else, email the owner at **' + SITE.email + '**.',
      chips: true
    };
  }

  function reply(query) {
    const raw = String(query || '');
    const q = norm(raw);
    if (!q) return { text: 'Type a question about JB HUB and I will help.' };
    const fq = fixQuery(q);
    const core = fq.split(' ').filter(function (w) { return !FILLER.has(w); }).join(' ');
    const reply1 = function (text, chips) { state.lastText = text; return { text: text, chips: chips }; };

    // ---- a topic chip was clicked (exact title) ----
    const exact = KNOWLEDGE.find(function (e) { return norm(e.title) === q; });
    if (exact) {
      state.ranked = rank(exact.keys.slice(0, 3).join(' ')).map(function (x) { return x.e; });
      state.shown = new Set([exact.id]);
      const rel = state.ranked.filter(function (e) { return e.id !== exact.id; }).slice(0, 3).map(function (e) { return e.title; });
      return reply1(exact.answer, rel.length ? rel : true);
    }

    // ---- small talk ----
    if (GREETINGS.includes(core) || GREETINGS.includes(q.split(' ').filter(function (w) { return !FILLER.has(w); }).join(' ')))
      return reply1('Hi! I am **JB AI**, the assistant for **JB HUB**. Ask me about the menu, features, games, login, errors, chat, notes, settings or anything on this website.', true);
    if (/^(thanks|thank you|thank u|thx|tysm|ty)\b/.test(q) || /^(thanks|thank you) /.test(fq) || THANKS.includes(q))
      return reply1('You are welcome! Ask me anything else about JB HUB.');
    if (BYES.includes(q) || BYES.includes(fq)) return reply1('Bye! Have fun on JB HUB.');

    const nm = q.match(/^(?:hi |hello |hey )?my name is ([a-z][a-z .'-]{0,30})$/);
    if (nm) {
      const who = nm[1].trim().replace(/\b[a-z]/g, function (c) { return c.toUpperCase(); });
      state.name = who;
      const creator = /^johan( biju)?$/i.test(who);
      return reply1('Nice to meet you, **' + who + '**!' + (creator ? " That is the name of JB HUB's creator." : '') + ' What would you like to know about JB HUB?');
    }
    if (/^(what'?s? is my name|do you know my name|who am i|what is my name)$/.test(q) || /\bmy name\b/.test(q) && /\b(what|know|remember)\b/.test(q))
      return reply1(state.name ? 'Your name is **' + state.name + '**.' : 'You have not told me yet. Type "my name is ..." and I will remember it for this chat.');
    if (/\b(who are you|your name|what are you)\b/.test(q))
      return reply1('I am **JB AI**, a built-in helper that knows the details of **JB HUB**. I run inside your browser, so no data is sent anywhere.');
    if (/\b(how are you|how r u|how do you do|whats up|what's up|wassup|how is it going)\b/.test(q))
      return reply1('I am doing great, thanks for asking! How can I help you with JB HUB?', true);
    if (/\b(joke|make me laugh|funny)\b/.test(q)) { const j = JOKES[state.joke++ % JOKES.length]; return reply1(j + '\n\nWant to play a game now? Ask me about the **Cyber Arcade**!'); }
    if (/\b(i love you|love you|marry me|you are the best|you are awesome)\b/.test(q))
      return reply1('Aww, thank you! I am just a helper bot, but I am happy to help you enjoy JB HUB.');
    if (/^(sorry|my bad|oops|pardon)\b/.test(q)) return reply1('No problem at all! What would you like to know?');
    if (/\b(stupid|useless|idiot|dumb|worst bot|bad bot|nonsense)\b/.test(q))
      return reply1('Sorry I could not help properly. Try asking in different words, or email the owner at **' + SITE.email + '** and they will help you.');
    if (/\b(what time|current time|time now|what date|todays date|today date|what day)\b/.test(q))
      return reply1('Your device says it is **' + new Date().toLocaleString() + '**.');
    if (/\b(how old are you|your age)\b/.test(q)) return reply1('I do not have an age – I am a small helper script living inside JB HUB.');
    if (/\bwhere (are you from|do you live)\b/.test(q)) return reply1('I live inside the JB HUB website, right here in your browser.');
    if (/^(help|\?|commands)$/.test(q)) {
      const h = KNOWLEDGE.find(function (e) { return e.id === 'ai_about'; });
      return reply1(h.answer, true);
    }
    if (AGAIN_RE.test(q)) return reply1(state.lastText || 'Ask me a question first and I can repeat the answer.');
    if (MORE_RE.test(q)) {
      const nxt = state.ranked.filter(function (e) { return !state.shown.has(e.id); }).slice(0, 2);
      if (!nxt.length) return reply1('That is everything I know about this topic. Ask me something else, or email the owner at **' + SITE.email + '**.', true);
      nxt.forEach(function (e) { state.shown.add(e.id); });
      return reply1(combine(nxt));
    }

    // ---- several questions in one message? ("where is menu and why error") ----
    const segs = raw.toLowerCase().split(/\s+(?:and|also|plus|then|but)\s+|[,;?!\n]+/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (segs.length > 1) {
      const picks = [];
      segs.forEach(function (sg) {
        const r = rank(sg);
        const words = norm(sg).split(' ').length;
        const asks = /\b(what|where|when|why|how|who|which|is|are|can|do|does|did|tell|list|show|explain|give)\b/.test(norm(sg));
        if (r.length && r[0].s >= MIN_SCORE && (asks || (words <= 2 && r[0].s >= 6)) && !picks.some(function (p) { return p.id === r[0].e.id; })) picks.push(r[0].e);
      });
      if (picks.length > 1) {
        const shown = picks.slice(0, 3);
        state.ranked = rank(raw).map(function (x) { return x.e; });
        state.shown = new Set(shown.map(function (e) { return e.id; }));
        return reply1(combine(shown), true);
      }
    }

    // ---- one question ----
    const ranked = rank(raw);
    if (!ranked.length || ranked[0].s < MIN_SCORE) {
      const near = ranked.filter(function (x) { return x.s >= 1; }).slice(0, 3).map(function (x) { return x.e.title; });
      if (near.length) {
        state.ranked = ranked.slice(0, 3).map(function (x) { return x.e; });
        state.shown = new Set();
        return reply1("I am not completely sure what you mean. Did you mean one of these? Tap a topic below, or ask again in different words.", near);
      }
      return fallback();
    }

    const best = ranked[0];
    let text = best.e.answer;
    const related = ranked.slice(1, 4).filter(function (x) { return x.s >= MIN_SCORE; }).map(function (x) { return x.e; });
    const close = related.filter(function (e, i) { return i < 2 && ranked[i + 1].s >= best.s * 0.6; });
    if (close.length) text += '\n\nYou may also want: ' + close.map(function (r) { return '**' + r.title + '**'; }).join(', ') + '.';
    state.ranked = ranked.filter(function (x) { return x.s >= MIN_SCORE; }).map(function (x) { return x.e; });
    state.shown = new Set([best.e.id]);
    return reply1(text, related.length ? related.map(function (e) { return e.title; }) : true);
  }

  /* ---------------- 3. UI ---------------- */
  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function format(s) {
    return escapeHtml(s)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g, '<a href="mailto:$1">$1</a>')
      .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/\n/g, '<br>');
  }

  const CSS = `
  #jbai-fab{position:fixed;right:16px;bottom:16px;z-index:60;width:54px;height:54px;border-radius:50%;border:1px solid rgba(255,255,255,.2);cursor:pointer;color:#fff;font-size:22px;background:linear-gradient(135deg,#9333ea,#6366f1);box-shadow:0 0 18px rgba(168,85,247,.6);display:flex;align-items:center;justify-content:center;transition:transform .2s}
  #jbai-fab:hover{transform:scale(1.08)}
  #jbai-panel{position:fixed;right:16px;bottom:80px;z-index:60;width:360px;max-width:calc(100vw - 24px);height:480px;max-height:calc(100vh - 100px);display:none;flex-direction:column;overflow:hidden;border-radius:18px;background:rgba(15,15,25,.96);border:1px solid rgba(168,85,247,.4);box-shadow:0 10px 40px rgba(0,0,0,.6);font-family:sans-serif;color:#f3f4f6}
  #jbai-panel.open{display:flex}
  .jbai-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:linear-gradient(90deg,rgba(147,51,234,.5),rgba(99,102,241,.4));border-bottom:1px solid rgba(255,255,255,.1)}
  .jbai-head b{font-size:14px}.jbai-head small{display:block;font-size:10px;color:#ddd6fe}
  .jbai-head button{background:rgba(255,255,255,.12);border:0;color:#fff;width:28px;height:28px;border-radius:8px;cursor:pointer}
  #jbai-log{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
  .jbai-msg{max-width:85%;padding:9px 12px;border-radius:14px;font-size:13px;line-height:1.45;word-wrap:break-word}
  .jbai-msg a{color:#c4b5fd;text-decoration:underline}
  .jbai-bot{align-self:flex-start;background:rgba(255,255,255,.08);border-bottom-left-radius:4px}
  .jbai-user{align-self:flex-end;background:linear-gradient(135deg,#9333ea,#6366f1);border-bottom-right-radius:4px}
  .jbai-chips{display:flex;flex-wrap:nowrap;gap:6px;padding:0 12px 8px;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:thin}
  .jbai-chips button{flex:0 0 auto;white-space:nowrap;font-size:11px;padding:5px 10px;border-radius:999px;border:1px solid rgba(168,85,247,.5);background:rgba(168,85,247,.15);color:#e9d5ff;cursor:pointer}
  .jbai-chips button:hover{background:rgba(168,85,247,.35)}
  .jbai-form{display:flex;gap:8px;padding:10px;border-top:1px solid rgba(255,255,255,.1)}
  .jbai-form input{flex:1;min-width:0;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:#fff;font-size:13px;outline:none}
  .jbai-form input:focus{border-color:#a855f7}
  .jbai-form button{padding:0 14px;border:0;border-radius:12px;background:linear-gradient(135deg,#9333ea,#6366f1);color:#fff;cursor:pointer;font-weight:700}
  .jbai-typing span{display:inline-block;width:6px;height:6px;margin:0 2px;border-radius:50%;background:#c4b5fd;animation:jbaiBlink 1s infinite}
  .jbai-typing span:nth-child(2){animation-delay:.15s}.jbai-typing span:nth-child(3){animation-delay:.3s}
  @keyframes jbaiBlink{0%,80%,100%{opacity:.25}40%{opacity:1}}
  `;

  function build() {
    if (document.getElementById('jbai-fab')) return;

    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    const fab = document.createElement('button');
    fab.id = 'jbai-fab';
    fab.type = 'button';
    fab.setAttribute('aria-label', 'Open JB AI assistant');
    fab.innerHTML = '<i class="fa-solid fa-robot"></i>';

    const panel = document.createElement('div');
    panel.id = 'jbai-panel';
    panel.innerHTML =
      '<div class="jbai-head"><div><b>JB AI</b><small>Ask me about JB HUB</small></div>' +
      '<button type="button" id="jbai-close" aria-label="Close">&times;</button></div>' +
      '<div id="jbai-log"></div>' +
      '<div class="jbai-chips" id="jbai-chips"></div>' +
      '<div class="jbai-form"><input id="jbai-input" type="text" autocomplete="off" placeholder="Type your question...">' +
      '<button type="button" id="jbai-send">Send</button></div>';

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    const log = panel.querySelector('#jbai-log');
    const input = panel.querySelector('#jbai-input');
    const chips = panel.querySelector('#jbai-chips');

    function add(text, who) {
      const d = document.createElement('div');
      d.className = 'jbai-msg ' + (who === 'user' ? 'jbai-user' : 'jbai-bot');
      d.innerHTML = who === 'user' ? escapeHtml(text) : format(text);
      log.appendChild(d);
      log.scrollTop = log.scrollHeight;
      return d;
    }

    function showChips() {
      chips.innerHTML = '';
      SUGGESTIONS.forEach(s => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = s;
        b.onclick = () => ask(s);
        chips.appendChild(b);
      });
    }

    function ask(text) {
      text = (text || '').trim();
      if (!text) return;
      add(text, 'user');
      input.value = '';
      const t = add('<span class="jbai-typing"><span></span><span></span><span></span></span>', 'bot');
      t.innerHTML = '<span class="jbai-typing"><span></span><span></span><span></span></span>';
      setTimeout(function () {
        const r = reply(text);
        t.innerHTML = format(r.text);
        log.scrollTop = log.scrollHeight;
      }, 450);
    }

    function toggle(open) {
      const willOpen = open === undefined ? !panel.classList.contains('open') : open;
      panel.classList.toggle('open', willOpen);
      if (willOpen) setTimeout(() => input.focus(), 50);
    }

    fab.addEventListener('click', () => toggle());
    panel.querySelector('#jbai-close').addEventListener('click', () => toggle(false));
    panel.querySelector('#jbai-send').addEventListener('click', () => ask(input.value));
    input.addEventListener('keydown', function (e) {
      e.stopPropagation(); // keep the site's own key handlers/games from reacting
      if (e.key === 'Enter') { e.preventDefault(); ask(input.value); }
    });
    ['keyup', 'keypress'].forEach(ev => input.addEventListener(ev, e => e.stopPropagation()));

    add("Hi! I am **JB AI**. Ask me about JB HUB's menu, features, games, login, errors, chat, notes, leaderboard, settings or how to contact the owner. Spelling mistakes are fine – I will still understand. What would you like to know?", 'bot');
    showChips();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();

  // Expose for testing / extending from the console
  window.JBAI = { ask: reply, knowledge: KNOWLEDGE, fix: function (t) { return fixQuery(norm(t)); }, rank: function (t) { return rank(t).map(function (x) { return { id: x.e.id, s: x.s }; }); } };
})();
