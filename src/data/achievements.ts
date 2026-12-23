export type Achievement = {
  title: string
  date: string        // e.g. 'March 2026'
  category: string    // e.g. 'Academic', 'Project', 'Competition', 'Certificate'
  org: string         // where it happened or who awarded it
  description: string
  link?: string       // optional certificate / proof / write-up
}
// Add real achievements at the top. Delete the two placeholders once you have your own.
// Only list things that actually happened: an empty list shows a friendly empty state.
export const achievements: Achievement[] = [
  { title: 'C.G.P.A: 3.8/4.0', date: 'December 2026', category: 'Academic', org: 'Kathmandu University, School of Engineering, Department of Artificial Intelligence',
    description: 'Maintained a high GPA while completing a rigorous course load in Computer Science and Mathematics.' },
  { title: 'Introduction to Cloud Computing with Azure', date: 'January 2026', category: 'Project', org: 'Microsoft Student Ambassador',
    description: 'Completed a hands-on project to deploy and manage applications on Azure cloud infrastructure.', link: 'https://drive.google.com/file/d/1TF-lIvShbdYKiSjZpE1xjfXXVkNeLU3q/view?usp=drivesdk'},
]