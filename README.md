# Kaiwi Coast website
Volunteer hub for the Kaiwi Coast, built for Livable Maunalua Hui.

# Run it on your computer
- navigate to folder in command line
- npm install 
- npm run dev : opens a live preview at http://localhost:4321 
- npm run build : creates the finished site in the dist/ folder 
- npm run preview # preview the finished build

# Updating events (no code)
Events live in Google Calendar (Kaiwi calendar in Google LHKH workspace). Add, edit, or delete them there and the website refreshes automatically. Give every event a Google Calendar color: blue for Events, green for Volunteering, and red for Announcements. The website uses the event color to decide which filter it belongs to; events without one of those colors are not shown.

## Google Calendar API setup
The website checks for updated events every five minutes. Because the key is used in a public browser request, it is visible to visitors; restricting it by API and website referrer is important. A private calendar requires a different authentication setup.

# Updating the history timeline
the timeline on the History page is built from the list in src/data/timeline.ts. Each entry has a year, a title, the text, and optional photos (kept in src/assets/timeline). Add or edit an entry there and the timeline updates. Entries show in the order they are listed.


