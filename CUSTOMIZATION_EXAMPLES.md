# Website Customization Examples

## 1. Hero Section (hero-section.tsx)
```tsx
// Change these lines to update your name and role
<motion.h1>
  Hi, I'm Kelly Liao  // <- Change to your name
</motion.h1>

<motion.p>
  Project Manager - Product Marketing  // <- Change to your role
</motion.p>
```

## 2. About Section (about-section.tsx)
```tsx
// Update your photo
<img
  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf"  // <- Replace with your photo URL
  alt="Your Name"
  className="w-full h-auto object-cover"
/>

// Update your biography
<p className="text-xl text-muted-foreground font-light leading-relaxed">
  I'm a passionate Project Manager with experience in...  // <- Add your own bio
</p>
```

## 3. Skills Section (skills-section.tsx)
```tsx
// Edit this array to list your skills
const skills = [
  { name: "Project Management", level: 90 },  // <- Add your skills
  { name: "Marketing Strategy", level: 85 },
  { name: "Team Leadership", level: 88 },
  // Add more skills...
];
```

## 4. Projects Section (projects-section.tsx)
```tsx
const projects = [
  {
    title: "Marketing Campaign",  // <- Your project title
    description: "Led a successful marketing campaign...",  // <- Your project description
    image: "your-project-image-url",  // <- Your project image
    liveUrl: "https://your-project-url.com",  // <- Your project URL
    githubUrl: "https://github.com/your-username/project"  // <- Your code repository
  },
  // Add more projects...
];
```

## 5. Contact Section (contact-section.tsx)
```tsx
const socialLinks = [
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://linkedin.com/in/your-profile"  // <- Your LinkedIn profile
  },
  {
    name: "Email",
    icon: Mail,
    href: "mailto:your.email@example.com"  // <- Your email address
  },
  // Update other social links...
];
```

## 6. Navigation (navigation.tsx)
```tsx
// Change your name in the navigation bar
<a href="#" className="text-xl font-bold">
  Kelly Liao  // <- Change to your name
</a>
```
