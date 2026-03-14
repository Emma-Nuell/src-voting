i want to build a quick access "vogue" theme voting website for my school so people can vote for their favorite nominees before the upcoming dinner and awards night.
i have set up both the backend and folder structure, using vite react and tailwind for the frontnend, and nodejs, mongoose for the backend, you are still free to install or add what you deem useful
the main things or features needed are
-a complete vogue themed website both in the landing page and the voting page
-since the website is open without credentials check, to prevent multiple votes, i have decided to use local-storage data as a check, so basically when someone votes the category the voted for(since not everyone would vote on every single category at once, some need time to think) is stored in local storage, then when the want to come back to revote with the same device since the have already voted on that category they wont be allowed to again
-an admin page, with a simple login check(password) against data stored in the frontend env, the admin page would serve one purpose, for the admin to add vote counts or numbers to different nominees in different category
-i have generated images representing to kind of represent each of the voting category(like an image of most social male with a well dressed man and all), so if this images could be added to the ui flow when showing the different categories and nominees, the images are currently in the public folder,the backend data would hold the link to them so when redering the data just use the image link from the data
-i have tanstack query and axios installed for api connection, there is an endpoints folder and hooks folder for this purpose
-also react-hot-toast for user notification and feedback
-there are two images attached that show the vogue dinner theme, if youre able to read images and use as guide, you can also incorporate the images into the ui if you deem it useful
-a ui feature to show live results or vote count each nominees has under their category as voting is live, this feature should be made to be easily turned off or commented out as its still under decision
-the object below is the data of the different voting categories with the respective nominees for each category, i am guessing there would be a seed file to transfer this data to the database following the model to be made
{
  "Man of the Year": [
    "David \"Goombi\" Agunbiade",
    "Sanusi Olamilekan",
    "UTCHMANJUSTICE THE BRAND",
    "Ogeniyi Isaac",
    "@duskwithdavidiii",
    "Mr BELLEZA",
    "Abel Nwachinemerem",
    "Ogbuagu Nzube",
    "Ajayi Adeoluwa"
  ],
  "Woman of the Year": [
    "UCHE",
    "Oluwatamilore Olatoye (Tamitoye)",
    "@_sharononwo",
    "Chinenye Chine (Nenye)",
    "Nicole Ugwueze (missnikholas)"
  ],
  "Most Influential Male": [
    "Sanusi Olamilekan",
    "Femi Majekodunmi (MAJEKS)",
    "Sultankamsi",
    "MR BELLEZA",
    "Great Shinade",
    "Ajayi Adeoluwa"
  ],
  "Most Influential Female": [
    "Oluwatamilore Olatoye (Tamitoye)",
    "BigNezz",
    "Nicole Ugwueze (missnikholas)"
  ],
  "Most Social Male": [
    "Bald boy",
    "Ace king",
    "Sultankamsi",
    "Yazee"
  ],
  "Most Social Female": [
    "Owoeye success",
    "Sai",
    "Oluwatamilore Olatoye (Tamitoye)",
    "BigNezz",
    "Nicole Ugwueze (missnikholas)",
    "Leenah"
  ],
  "Sportsman of the year": [
    "Willingness(Jamson)",
    "Yusuf Jamal",
    "@duskwithdavidiii_",
    "Smart",
    "Muppy",
    "@niyi_jr_"
  ],
  "Sportswoman of the year": [
    "Blessing Fifi Emechebe",
    "Dabeluum",
    "Sultan",
    "Daniella",
    "@itssimplyese"
  ],
  "Most Fashionable Male": [
    "UTOCHMANJUSTICE THE BRAND",
    "Tito Nwafor",
    "Igb",
    "@me_love_bress",
    "Bald boy",
    "@duskwithdavidiii_",
    "@cruisewith_soma"
  ],
  "Most Fashionable Female": [
    "Ellie Kay",
    "Nicole Ugwueze (missnikholas)",
    "Angel Ngozi",
    "Temiloluwa Asagunla (temi_ladele)",
    "Redhotsasa"
  ],
  "Graphic Designer of the Year": [
    "Axios Design (Amari David)",
    "Jkdesigns",
    "Grafixsage",
    "The Graphic Evangelist",
    "Uwaje Benedict Chukwunonso (bnu_creative)",
    "@duskwithdavidii",
    "Michael",
    "@panoram.ic_",
  ],
  "Photographer of the Year": [
    "KrayEON",
    "Pazz",
    "GEN PHOTOGRAPHY (Nelson)"
    "CHRISTAR CONCEPT",
    "@panoram.ic_",
    "@duskwithdavidii",
    "@eniojustudio",
    "EmyMike1",
    "Henshaw Lens (MMC)"
  ],
  "Videographer of the Year": [
    "@ifeanyimecha",
    "@eniojustudio",
    "OFUKA",
    "Damian Visuals",
    "Razmek visuals",
    "Henshaw Lens(MMC)",
    "Clipped by utchmanjustice",
    "@duskwithdavidiii_",
    "Sai"
  ],
  "Content Creator of the Year": [
    "Ayo(vibeswithayyy)",
    "UTOHMANJUSTICE THE BRAND",
    "Redhotasa",
    "Sai",
    "Orewiththeclover",
    "Tomiwa",
    "JessansNic (TikTok)"
  ],
  "Brand of the Year": [
    "MODAWRLD",
    "BORNWITHSWAGGG",
    "UTCHMANJUSTICE THE BRAND",
    "SANTOS",
    "BELLEZA",
    "@lines.xyz",
    "Astropulse",
    "@veesluxeandbeauty",
    "IMEL",
    "seylives"
  ],
  "Best Cafeteria": [
    "Captain Cook",
    "Med Caf",
    "Caf 1",
    "Caf 2"
  ],
  "Entrepreneur of the Year": [
    "Kiks signature",
    "@_ballons_and_more",
    "Cakes by Sharun",
    "Chiweteh Clara (Science)",
    "Kuli munch",
    "Variety hub by Ope",
    "Matilda(braidsby_matilda)",
    "Shantel",
    "@the_righteous_collection05",
    "Tee's treats"
  ],
  "Best Lecturer": [
    "Prof Olusola Olujobi",
    "Pharm Bako",
    "Prof Linus",
    "Barr Utebor",
    "Dr Azeez",
    "Mr Adekoya Adeleke",
    "Mr Laoye",
    "Prof Aweh",
    "Mrs Azazi",
    "Mr Femi"
  ],
  "Rookie of the year": [
    "Abolaji Adefenwa",
    "Danieszn",
    "Deborah Oyem",
    "Kabirah Adeporo",
    "Ruth Okotie",
    "Tamzy",
    "Obiefule shantel"
  ],
  "Artist of the Year": [
    "JTXBARZ",
    "Mavoswago",
    "Eggerton",
    "@duskwithdavidiii_",
    "Teemane",
    "Tenthikon"
  ],
}

-this are the main features needed from the website, every other detail is left to you, feel free