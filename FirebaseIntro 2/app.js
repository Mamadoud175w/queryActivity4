const realMadrid = {
  "team name": "Real Madrid",
  city: "Madrid",
  country: "Spain",
  "top scorers": ["Ronaldo", "Benzema", "Hazard"],
  "worldwide fans (in millions)": 798,
};

const barcelona = {
  "team name": "Barcelona",
  city: "Barcelona",
  country: "Spain",
  "top scorers": ["Messi", "Suarez", "Puyol"],
  "worldwide fans (in millions)": 738,
};

const manchesterUnited = {
  "team name": "Manchester United",
  city: "Manchester",
  country: "England",
  "top scorers": ["Cantona", "Rooney", "Ronaldo"],
  "worldwide fans (in millions)": 755,
};

const manchesterCity = {
  "team name": "Manchester City",
  city: "Manchester",
  country: "England",
  "top scorers": ["Sterling", "Aguero", "Haaland"],
  "worldwide fans (in millions)": 537,
};

const brazilNT = {
  "team name": "Brazil National Team",
  city: "Not applicable",
  country: "Brazil",
  "top scorers": ["Ronaldinho", "Cafu", "Bebeto"],
  "worldwide fans (in millions)": 950,
};

const argentinaNT = {
  "team name": "Argentina National Team",
  city: "Not applicable",
  country: "Argentina",
  "top scorers": ["Messi", "Batistuta", "Maradona"],
  "worldwide fans (in millions)": 888,
};

const atleticoMadrid = {
  "team name": "Atletico Madrid",
  city: "Madrid",
  country: "Spain",
  "top scorers": ["Aragonés", "Griezmann", "Torez"],
  "worldwide fans (in millions)": 400,
};

// db.collection("teams").doc("realMadrid").set(realMadrid);
// db.collection("teams").doc("barcelona").set(barcelona);
// db.collection("teams").doc("manchesterUnited").set(manchesterUnited);
// db.collection("teams").doc("manchesterCity").set(manchesterCity);
// db.collection("teams").doc("brazilNT").set(brazilNT);
// db.collection("teams").doc("argentinaNT").set(argentinaNT);
// db.collection("teams").doc("atleticoMadrid").set(atleticoMadrid);

// Q1: All teams in Spain
// db.collection("teams")
//   .where("country", "==", "Spain")
//   .get()
//   .then((data) => {
//     let mydocs = data.docs;

//     mydocs.forEach((d) => {
//       console.log(d.data());
//     });
//   });

// Q2: All teams in Madrid, Spain
// db.collection("teams")
//   .where("country", "==", "Spain")
//   .where("city", "==", "Madrid")
//   .get()
//   .then((data) => {
//     let mydocs = data.docs;

//     mydocs.forEach((d) => {
//       console.log(d.data());
//     });
//   });

// Q3: All national teams
// db.collection("teams")
//   .where("city", "==", "Not applicable")
//   .get()
//   .then((data) => {
//     let mydocs = data.docs;

//     mydocs.forEach((d) => {
//       console.log(d.data());
//     });
//   });
//Q4: All teams not in Spain
// db.collection("teams")
//   .where("country", "!=", "Spain")
//   .get()
//   .then((data) => {
//     let mydocs = data.docs;

//     mydocs.forEach((d) => {
//       console.log(d.data());
//     });
//   });

//Q5: All teams not in Spain and not in England
// db.collection("teams")
//   .where("country", "not-in", ["Spain", "England"])
//   .get()
//   .then((data) => {
//     let mydocs = data.docs;

//     mydocs.forEach((d) => {
//       console.log(d.data());
//     });
//   });

// Q6: All teams in Spain with more than 700M fans
// db.collection("teams")
//   .where("country", "==", "Spain")
//   .where("worldwide fans (in millions)", ">", 700)
//   .get()
//   .then((data) => {
//     let mydocs = data.docs;

//     mydocs.forEach((d) => {
//       console.log(d.data());
//     });
//   });

// Q7: All teams with a number of fans in the range of 500M and 600M
// db.collection("teams")
//   .where("worldwide fans (in millions)", ">=", 500)
//   .where("worldwide fans (in millions)", "<=", 600)
//   .get()
//   .then((data) => {
//     const mydocs = data.docs;

//     mydocs.forEach((d) => {
//       console.log(d.data());
//     });
//   });

// Q8: All teams where Ronaldo is a top scorer
// db.collection("teams")
//   .where("top scorers", "array-contains", "Ronaldo")
//   .get()
//   .then((data) => {
//     const mydocs = data.docs;

//     mydocs.forEach((d) => {
//       console.log(d.data());
//     });
//   });

// Q9: All teams where Ronaldo, Maradona, or Messi is a top scorer
// db.collection("teams")
//   .where("top scorers", "array-contains-any", ["Ronaldo", "Maradona", "Messi"])
//   .get()
//   .then((data) => {
//     const mydocs = data.docs;

//     mydocs.forEach((d) => {
//       console.log(d.data());
//     });
//   });

// Update Real Madrid fans and team name
// db.collection("teams").doc("realMadrid").update({
//   "worldwide fans (in millions)": 811,
//   "team name": "Real Madrid FC",
// });

// Update Barcelona fans and team name
// db.collection("teams").doc("barcelona").update({
//   "worldwide fans (in millions)": 747,
//   "team name": "FC Barcelona",
// });

// Update top scorers
// db.collection("teams")
//   .doc("realMadrid")
//   .update({
//     "top scorers": firebase.firestore.FieldValue.arrayRemove("Hazard"),
//   });
// db.collection("teams")
//   .doc("realMadrid")
//   .update({
//     "top scorers": firebase.firestore.FieldValue.arrayUnion("Crispo"),
//   });

// db.collection("teams")
//   .doc("barcelona")
//   .update({
//     "top scorers": firebase.firestore.FieldValue.arrayRemove("Puyol"),
//   });
// db.collection("teams")
//   .doc("barcelona")
//   .update({
//     "top scorers": firebase.firestore.FieldValue.arrayUnion("Deco"),
//   });

// Add jersey colors
// db.collection("teams")
//   .doc("realMadrid")
//   .update({
//     color: { Home: "White", Away: "Black" },
//   });
// db.collection("teams")
//   .doc("barcelona")
//   .update({
//     color: { Home: "Red", Away: "Gold" },
//   });

// Update Away Jerseys
// db.collection("teams").doc("realMadrid").update({
//   "color.Away": "Purple",
// });
// db.collection("teams").doc("barcelona").update({
//   "color.Away": "Pink",
// });
