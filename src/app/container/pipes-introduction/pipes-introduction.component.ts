import { Component, OnInit } from '@angular/core';
import { title } from 'process';

@Component({
  selector: 'app-pipes-introduction',
  templateUrl: './pipes-introduction.component.html',
  styleUrls: ['./pipes-introduction.component.scss']
})
export class PipesIntroductionComponent {

  title = `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deserunt, adipisci vero! Hic voluptates
                cupiditate, dolorem numquam consectetur expedita fuga eius facere tenetur quam assumenda reiciendis
                reprehenderit, omnis rem cumque sequi deserunt repellendus voluptatem quo enim unde eos. Architecto
                excepturi inventore ut voluptas nostrum.`

  corseArr = [
    {
      title: 'FullStack-Developer',
      discription: 'Full Stack Web Development courses cover both front-end and back-end technologies, including HTML, CSS, JavaScript, and server-side programming. You can learn how to create responsive web applications, manage databases, and use frameworks like React or Node.js. These courses often include topics on APIs, version control with Git, and deployment strategies.',
      fees: 30000,
      student: 987453,
      rating: 8.65,
      startDate: new Date(2026, 1, 24),
      endDate: new Date(2026, 2, 24)
    },
    {
      title: 'Menstack-Developer',
      discription: 'A MERN stack developer is a full-stack web developer who builds end-to-end applications using JavaScript across MongoDB (database), Express.js (backend framework), React (frontend library), and Node.js ',
      fees: 25000,
      student: 50000,
      rating: 5.65,
      startDate: new Date(2025, 1, 24),
      endDate: new Date(2025, 2, 24)
    },
    {
      title: 'DSA',
      discription: 'DSA most commonly stands for Data Structures and Algorithms—the core computer science concepts for organizing data (arrays, trees, graphs, hash maps) and solving problems efficiently (searching, sorting, dynamic programming).',
      fees: 45000,
      student: 150000,
      rating: 9.65,
      startDate: new Date(2026, 1, 24),
      endDate: new Date(2027, 2, 24)
    },
    {
      title: 'AI',
      discription: 'Artificial intelligence (AI) is the ability of computer systems to do tasks that usually require human intelligence—like learning from data, spotting patterns, reasoning, solving problems, and making decisions',
      fees: 60000,
      student: 250000,
      rating: 9.98,
      startDate: new Date(2026, 1, 24),
      endDate: new Date(2027, 2, 24)
    },
  ]

  Information="Java started in the early 1990s at Sun Microsystems as a project called Oak—led by James Gosling, Mike Sheridan, and Patrick Naughton—before being rebranded and officially released as Java 1.0 in January 1996 around its write once, run anywhere JVM"
}
