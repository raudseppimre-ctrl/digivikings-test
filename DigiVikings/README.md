# Digivikings developer candidate homework

This project contains boilerplate for a Spring Boot + React application powered by a PostgreSQL database. Your task is to implement missing functionality to enable user to
interact with the data in this database.

You need Java 17+, Docker, and NodeJS 14+ to build and run this app. The frontend, located
in [homework-frontend](homework-frontend), can be initialized with `npm install` and started
with `npm start`. Backend can be started with the `bootRun` gradle task.

Migration scripts in [src/main/resources/db/migration](src/main/resources/db/migration)


General:
-Crate a simple web application. Use the provided index.html as base for sectors data (and as hint what page should contain).
-Create separate frontend and backend.
-Store the sectors for selectbox to database.
-User must be able to select multiple sectors and save the selection data to database.
-Sector selections are saved per user, if user exists already update the data instead.
-The restore button must restore the selection according to the user name written in the user text edit.
-Add additional simple administrative view where user can edit (add/remove/update) sectors (global, no need to do user base).
-Make it runnable in docker.

Tasks:
1.	Create a responsive single page application using Angular or React
      a.	Use index.html as the basis
      b.	NB! Index.html has deficiencies
      c.	Make it look as good as you can visually in a reasonable time
2.	"Sectors" selectbox:
      a.	Add all the entries from the index.html "Sectors" selectbox to database
      b.	Compose the "Sectors" selectbox using data from database
3.	Perform the following activities after the "Save" button has been pressed:
      a.	Validate all input data (all fields are mandatory)
      b.	Store all input data to database (Name, Sectors)
      c.	Refill the form using stored data (API response after saving/updatin)
      d.	Allow the user to edit his/her own data (Save button with already used username earlier)
4.	Create a separate view to edit "Sectors" contents
      a.	Link the two views together
      b.	Both views need to be responsive
5.  Create docker script(s) to run the solution with single Compose

Write us Your best code!
1. After completing the tasks, please provide us with:
1. Full database dump (structure and data - this can be a script used by docker image creation, no need to send separate SQL files)
2. Source code with docker scripts.
