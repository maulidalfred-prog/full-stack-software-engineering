// My first Typescript cohort introduction
interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Alfred Maulid",
    location: "Kenya",
    goals: [
        "Learn TypeScript",
        "Become a Full Stack Software Engineer",
        "Build real-world projects"
    ],
    githubUrl: "https://github.com/maulidalfred-prog"
};

function introduce(member: CohortMember): string {
  return `My name is ${member.name}, I am from ${member.location}, and my goals are ${member.goals.join(", ")}.`;
}

console.log(introduce(member));