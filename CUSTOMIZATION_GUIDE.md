# Website Customization Guide

## 1. Basic Information
Edit `client/index.html` to change:
- Website title
- Meta description
- Favicon (if you want to add one)

## 2. Personal Information
Edit `client/src/components/hero-section.tsx`:
- Change "John Doe" to your name
- Update your title/role
- Modify the introduction text

## 3. About Section
Edit `client/src/components/about-section.tsx`:
- Update the image URL with your photo
- Modify your biography
- Add or remove paragraphs as needed

## 4. Skills
Edit `client/src/components/skills-section.tsx`:
- Modify the `skills` array to list your own skills
- Adjust the proficiency levels (0-100)
- Add or remove skills as needed

## 5. Projects
Edit `client/src/components/projects-section.tsx`:
- Update the `projects` array with your own projects
- Add project screenshots/images
- Include links to live demos and GitHub repositories

Example project format:
```typescript
{
  title: "Your Project Name",
  description: "Description of your project",
  image: "URL to your project screenshot",
  liveUrl: "URL to live demo",
  githubUrl: "URL to GitHub repository"
}
```

## 6. Contact Information
Edit `client/src/components/contact-section.tsx`:
- Update social media links
- Change email address
- Modify or add new contact methods

## Image Guidelines
- Host your images on a reliable image hosting service
- Use images with appropriate dimensions:
  - Profile photo: Recommended 800x800px
  - Project screenshots: Recommended 1200x800px
- Optimize images for web use (compress them)
- Use professional, high-quality images

## Example Customization

Here's how to modify the hero section:

```typescript
// In hero-section.tsx
<motion.h1>
  Hi, I'm [Your Name]
</motion.h1>

<motion.p>
  [Your Role/Title]
</motion.p>
```

For projects:

```typescript
// In projects-section.tsx
const projects = [
  {
    title: "[Your Project Name]",
    description: "[Your Project Description]",
    image: "[Your Project Image URL]",
    liveUrl: "[Your Live Demo URL]",
    githubUrl: "[Your GitHub Repository URL]"
  },
  // Add more projects...
];
```
