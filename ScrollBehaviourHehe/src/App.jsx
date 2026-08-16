import { useState } from "react";
import { useRef } from "react";
import "./App.css";

const cards = [{
  
    "id": 1,
    "subject": "DBMS",
    "topic": "normalization",
    "type": "definition",
    "difficulty": "easy",
    "title": "What is 2NF?",
    "content": "A relation is in 2NF if it is in 1NF and has no partial dependency.",
    "tags": ["2NF", "normalization", "DBMS"]
  },
  {
    "id": 2,
    "subject": "DBMS",
    "topic": "B Tree",
    "type": "concept",
    "difficulty": "moderate",
    "title": "Insertion into B Tree",
    "content": "An m-way B Tree cannot have more than m children and m - 1 keys.",
    "tags": ["DBMS", "DSA", "B Tree", "Indexing"]
  },
  {
    "id": 3,
    "subject": "DBMS",
    "topic": "normalization",
    "type": "definition",
    "difficulty": "easy",
    "title": "What is 1NF?",
    "content": "A relation is in 1NF if each cell contains atomic values and there are no repeating groups.",
    "tags": ["DBMS", "normalization", "1NF"]
  },
  {
    "id": 4,
    "subject": "DBMS",
    "topic": "B+ Tree",
    "type": "concept",
    "difficulty": "moderate",
    "title": "Insertion into B+ Tree",
    "content": "Actual records are stored only in the leaf nodes of a B+ Tree.",
    "tags": ["DBMS", "DSA", "B+ Tree", "Indexing"]
  },
  {
    "id": 5,
    "subject": "DBMS",
    "topic": "3NF",
    "type": "definition",
    "difficulty": "easy",
    "title": "What is 3NF?",
    "content": "A relation is in 3NF if it is in 2NF and contains no transitive dependencies.",
    "tags": ["DBMS", "normalization", "3NF"]
  },
  {
    "id": 6,
    "subject": "DBMS",
    "topic": "BCNF",
    "type": "definition",
    "difficulty": "moderate",
    "title": "What is BCNF?",
    "content": "A relation is in BCNF if every determinant is a candidate key.",
    "tags": ["DBMS", "normalization", "BCNF"]
  },
  {
    "id": 7,
    "subject": "DBMS",
    "topic": "Functional Dependency",
    "type": "definition",
    "difficulty": "easy",
    "title": "What is Functional Dependency?",
    "content": "Functional dependency exists when one attribute uniquely determines another attribute.",
    "tags": ["DBMS", "FD", "normalization"]
  },
  {
    "id": 8,
    "subject": "DBMS",
    "topic": "Keys",
    "type": "definition",
    "difficulty": "easy",
    "title": "What is a Candidate Key?",
    "content": "A candidate key is a minimal set of attributes that uniquely identifies a tuple.",
    "tags": ["DBMS", "Keys", "Candidate Key"]
  },
  {
    "id": 9,
    "subject": "DBMS",
    "topic": "Keys",
    "type": "definition",
    "difficulty": "easy",
    "title": "What is a Primary Key?",
    "content": "A primary key is the candidate key selected to uniquely identify tuples in a relation.",
    "tags": ["DBMS", "Keys", "Primary Key"]
  },
  {
    "id": 10,
    "subject": "DBMS",
    "topic": "Keys",
    "type": "definition",
    "difficulty": "easy",
    "title": "What is a Foreign Key?",
    "content": "A foreign key is an attribute that references the primary key of another relation.",
    "tags": ["DBMS", "Keys", "Foreign Key"]
  },
  {
    "id": 11,
    "subject": "DBMS",
    "topic": "Indexing",
    "type": "concept",
    "difficulty": "moderate",
    "title": "Primary Index",
    "content": "A primary index is created on the ordering key field of an ordered file.",
    "tags": ["DBMS", "Indexing", "Primary Index"]
  },
  {
    "id": 12,
    "subject": "DBMS",
    "topic": "Indexing",
    "type": "concept",
    "difficulty": "moderate",
    "title": "Secondary Index",
    "content": "A secondary index is created on a non-ordering attribute of a file.",
    "tags": ["DBMS", "Indexing", "Secondary Index"]
  },
  {
    "id": 13,
    "subject": "DBMS",
    "topic": "Transactions",
    "type": "definition",
    "difficulty": "easy",
    "title": "What is a Transaction?",
    "content": "A transaction is a sequence of database operations treated as a single logical unit.",
    "tags": ["DBMS", "Transaction", "ACID"]
  },
  {
    "id": 14,
    "subject": "DBMS",
    "topic": "Transactions",
    "type": "definition",
    "difficulty": "easy",
    "title": "What is Atomicity?",
    "content": "Atomicity ensures that either all operations of a transaction are completed or none are.",
    "tags": ["DBMS", "ACID", "Atomicity"]
  },
  {
    "id": 15,
    "subject": "DBMS",
    "topic": "Transactions",
    "type": "definition",
    "difficulty": "easy",
    "title": "What is Consistency?",
    "content": "Consistency ensures that the database moves from one valid state to another.",
    "tags": ["DBMS", "ACID", "Consistency"]
  },
  {
    "id": 16,
    "subject": "DBMS",
    "topic": "Transactions",
    "type": "definition",
    "difficulty": "easy",
    "title": "What is Isolation?",
    "content": "Isolation ensures that concurrent transactions do not interfere with each other.",
    "tags": ["DBMS", "ACID", "Isolation"]
  },
  {
    "id": 17,
    "subject": "DBMS",
    "topic": "Transactions",
    "type": "definition",
    "difficulty": "easy",
    "title": "What is Durability?",
    "content": "Durability ensures that committed data remains permanent even after system failure.",
    "tags": ["DBMS", "ACID", "Durability"]
  },
  {
    "id": 18,
    "subject": "DBMS",
    "topic": "ER Model",
    "type": "concept",
    "difficulty": "easy",
    "title": "What is an Entity?",
    "content": "An entity is a real-world object that can be distinctly identified.",
    "tags": ["DBMS", "ER Model", "Entity"]
  },
  {
    "id": 19,
    "subject": "DBMS",
    "topic": "ER Model",
    "type": "concept",
    "difficulty": "easy",
    "title": "What is a Relationship?",
    "content": "A relationship represents an association between entities.",
    "tags": ["DBMS", "ER Model", "Relationship"]
  },
  {
    "id": 20,
    "subject": "DBMS",
    "topic": "SQL",
    "type": "query",
    "difficulty": "easy",
    "title": "SQL Command to Retrieve All Records",
    "content": "SELECT * FROM table_name;",
    "tags": ["DBMS", "SQL", "SELECT"]
  },
  {
    "id": 21,
    "subject": "DBMS",
    "topic": "SQL",
    "type": "query",
    "difficulty": "easy",
    "title": "SQL Command to Delete Records",
    "content": "DELETE FROM table_name WHERE condition;",
    "tags": ["DBMS", "SQL", "DELETE"]
  },
  {
    "id": 22,
    "subject": "DBMS",
    "topic": "SQL",
    "type": "query",
    "difficulty": "easy",
    "title": "SQL Command to Update Records",
    "content": "UPDATE table_name SET column=value WHERE condition;",
    "tags": ["DBMS", "SQL", "UPDATE"]
  },
  {
    "id": 23,
    "subject": "DBMS",
    "topic": "Relational Algebra",
    "type": "concept",
    "difficulty": "moderate",
    "title": "Selection Operation",
    "content": "Selection retrieves tuples that satisfy a given condition.",
    "tags": ["DBMS", "Relational Algebra", "Selection"]
  },
  {
    "id": 24,
    "subject": "DBMS",
    "topic": "Relational Algebra",
    "type": "concept",
    "difficulty": "moderate",
    "title": "Projection Operation",
    "content": "Projection retrieves specified attributes from a relation.",
    "tags": ["DBMS", "Relational Algebra", "Projection"]
  },
  {
    "id": 25,
    "subject": "DBMS",
    "topic": "Hashing",
    "type": "concept",
    "difficulty": "moderate",
    "title": "What is Hashing?",
    "content": "Hashing maps search keys to memory locations using a hash function.",
    "tags": ["DBMS", "Hashing", "Indexing"]
  },
  {
    "id": 26,
    "subject": "DBMS",
    "topic": "Concurrency Control",
    "type": "concept",
    "difficulty": "hard",
    "title": "What is Deadlock?",
    "content": "Deadlock occurs when transactions wait indefinitely for each other to release resources.",
    "tags": ["DBMS", "Concurrency", "Deadlock"]
  },
  {
    "id": 27,
    "subject": "DBMS",
    "topic": "File Organization",
    "type": "concept",
    "difficulty": "moderate",
    "title": "Sequential File Organization",
    "content": "Records are stored one after another in a specific sorted order.",
    "tags": ["DBMS", "File Organization", "Sequential"]
  },
  {
    "id": 28,
    "subject": "DBMS",
    "topic": "Distributed DBMS",
    "type": "definition",
    "difficulty": "moderate",
    "title": "What is Distributed DBMS?",
    "content": "A Distributed DBMS manages databases distributed across multiple locations.",
    "tags": ["DBMS", "Distributed DBMS"]
  },
  {
    "id": 29,
    "subject": "DBMS",
    "topic": "B Tree",
    "type": "concept",
    "difficulty": "moderate",
    "title": "Deletion in B Tree",
    "content": "During deletion, keys may be borrowed from siblings or nodes may merge to maintain balance.",
    "tags": ["DBMS", "DSA", "B Tree", "Deletion"]
  },
  {
    "id": 30,
    "subject": "DBMS",
    "topic": "B+ Tree",
    "type": "concept",
    "difficulty": "moderate",
    "title": "Leaf Node Linking in B+ Tree",
    "content": "Leaf nodes in a B+ Tree are linked for efficient sequential access.",
    "tags": ["DBMS", "DSA", "B+ Tree", "Indexing"]
  }];
function App() {

  const cardLoop = [cards[cards.length - 1], ...cards, cards[0]];
  const track = useRef(null);

  const scrollDet = () => {
    const trackScroll = track.current;

    const scrollT = trackScroll.scrollTop;
    const scrollH = trackScroll.scrollHeight;
    const clientH = trackScroll.clientHeight;

    console.log(scrollT);
    console.log(scrollH);
    console.log(clientH);

    if (scrollT + clientH >= scrollH - 5) {

      trackScroll.scrollTo({
        top: clientH,
        behavior: "auto"
      });

    }

    if (scrollT <= 5){
      
      trackScroll.scrollTo({
        top: scrollH - clientH * 2,
        behavior: "auto"
      });

    }
  };

  
  
  return (
    <main className="app">
  <div className="card-track" ref={track} onScroll={scrollDet}>
    {cardLoop.map((card, index) => (
      <section className="glasscard" key = {`${card.id}.${index}`}>
        <h1>{card.subject}</h1>
        <h2>{card.topic}</h2>
        <p>{card.content}</p>
      </section>
    ))}
  </div>
</main>
  );
}


export default App;