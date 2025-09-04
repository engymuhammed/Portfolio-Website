import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html'
})
export class ProjectsComponent {
  projects = [
    {
      title: 'Tourism Guiding',
      description: `Developed a comprehensive tourism guiding project aimed at enhancing travel experiences by
                    providing detailed information about attractions,
                    local culture, and practical travel tips. The project
                    emphasizes personalized itineraries and
                    user-friendly navigation, making it easier for
                    travelers to explore and appreciate their
                    destinations.`,
      image: 'assets/project1.png',
      link: '#'
    },

    {
      title: 'Notes App', description: `Created a user-friendly notes application designed
to help users efficiently capture and organize their
thoughts and tasks. The app features easy
note-taking, categorization, and search
functionalities, ensuring quick access to important
information. Focused on delivering a seamless user
experience with a clean interface and intuitive
navigation.`,
      image: 'assets/project2.png', link: '#'
    },
    {
      title: 'News App', description: `Developed a dynamic news application that
aggregates the latest articles from various sources,
providing users with real-time updates on current
events. The app features personalized news feeds,
category filters, and bookmarking options,
enhancing the user experience. Emphasized a clean,
responsive design to ensure easy navigation and
accessibility across devices.`,
      image: 'assets/project3.png', link: '#'
    }
  ];
}
