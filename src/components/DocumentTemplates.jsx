import React, { useState } from 'react';
import { 
  BookOpenIcon, 
  DocumentTextIcon, 
  AcademicCapIcon, 
  ChatBubbleLeftRightIcon,
  NewspaperIcon,
  UserIcon,
  CodeBracketIcon,
  LightBulbIcon,
  DocumentDuplicateIcon
} from '@heroicons/react/24/outline';
import { Modal, Button } from './SharedUI';

const templates = [
  {
    id: 'blank',
    name: 'Blank Document',
    description: 'Start with a clean slate',
    icon: DocumentTextIcon,
    content: '',
    category: 'general'
  },
  {
    id: 'blog-post',
    name: 'Blog Post',
    description: 'Perfect for web content and articles',
    icon: NewspaperIcon,
    content: `# Blog Post Title

## Introduction
Start with a compelling hook that draws readers in...

## Main Content
### Section 1
Your first main point goes here...

### Section 2
Your second main point goes here...

### Section 3
Your third main point goes here...

## Conclusion
Wrap up your thoughts and leave readers with something to think about...

---
*Published on [Date]*
*Reading time: [X] minutes*`,
    category: 'content'
  },
  {
    id: 'novel-chapter',
    name: 'Novel Chapter',
    description: 'Structure for fiction writing',
    icon: BookOpenIcon,
    content: `# Chapter [Number]: [Chapter Title]

[Scene setting and atmosphere]

[Character dialogue and action]

[Plot development]

[Chapter ending - cliffhanger or resolution]

---
*Word count: [X] words*
*Chapter [X] of [Total Chapters]*`,
    category: 'fiction'
  },
  {
    id: 'academic-essay',
    name: 'Academic Essay',
    description: 'Formal academic writing structure',
    icon: AcademicCapIcon,
    content: `# [Essay Title]

## Abstract
Brief summary of your research and findings...

## Introduction
### Background
Context and background information...

### Thesis Statement
Your main argument or research question...

## Literature Review
### Previous Research
Summary of existing literature...

### Research Gap
What your research addresses...

## Methodology
### Research Design
How you conducted your research...

### Data Collection
Methods used to gather data...

## Results
### Findings
Your main results and discoveries...

### Analysis
Interpretation of your findings...

## Discussion
### Implications
What your results mean...

### Limitations
Acknowledgment of study limitations...

## Conclusion
### Summary
Recap of main points...

### Future Research
Suggestions for further study...

## References
[List your sources here]`,
    category: 'academic'
  },
  {
    id: 'meeting-notes',
    name: 'Meeting Notes',
    description: 'Organized meeting documentation',
    icon: ChatBubbleLeftRightIcon,
    content: `# Meeting Notes: [Meeting Title]

**Date:** [Date]
**Time:** [Start Time] - [End Time]
**Location:** [Location/Virtual]
**Attendees:** [List of participants]

## Agenda
1. [Agenda item 1]
2. [Agenda item 2]
3. [Agenda item 3]

## Discussion Points

### [Topic 1]
- [Key point 1]
- [Key point 2]
- [Action item 1]

### [Topic 2]
- [Key point 1]
- [Key point 2]
- [Action item 2]

## Decisions Made
- [Decision 1]
- [Decision 2]

## Action Items
| Task | Assigned To | Due Date | Status |
|------|-------------|----------|--------|
| [Task 1] | [Name] | [Date] | [ ] |
| [Task 2] | [Name] | [Date] | [ ] |

## Next Meeting
**Date:** [Date]
**Time:** [Time]
**Agenda:** [Brief agenda]`,
    category: 'business'
  },
  {
    id: 'resume',
    name: 'Resume/CV',
    description: 'Professional resume template',
    icon: UserIcon,
    content: `# [Your Name]

## Contact Information
- **Email:** [your.email@example.com]
- **Phone:** [Your Phone Number]
- **Location:** [City, State]
- **LinkedIn:** [LinkedIn Profile URL]

## Professional Summary
Brief overview of your professional background and career objectives...

## Work Experience

### [Job Title] | [Company Name]
*[Start Date] - [End Date]*
- [Key achievement 1]
- [Key achievement 2]
- [Key achievement 3]

### [Previous Job Title] | [Previous Company]
*[Start Date] - [End Date]*
- [Key achievement 1]
- [Key achievement 2]
- [Key achievement 3]

## Education

### [Degree Name] | [University Name]
*[Graduation Year]*
- GPA: [X.XX]
- Relevant coursework: [Course 1, Course 2, Course 3]

## Skills
- **Technical Skills:** [Skill 1, Skill 2, Skill 3]
- **Soft Skills:** [Skill 1, Skill 2, Skill 3]
- **Languages:** [Language 1, Language 2]

## Certifications
- [Certification 1] - [Issuing Organization] ([Year])
- [Certification 2] - [Issuing Organization] ([Year])

## Projects
### [Project Name]
- [Project description and your role]
- [Technologies used]
- [Outcomes achieved]`,
    category: 'professional'
  },
  {
    id: 'technical-doc',
    name: 'Technical Documentation',
    description: 'For software and technical writing',
    icon: CodeBracketIcon,
    content: `# [Project/Feature Name] Documentation

## Overview
Brief description of what this document covers...

## Table of Contents
1. [Section 1](#section-1)
2. [Section 2](#section-2)
3. [Section 3](#section-3)

## Prerequisites
- [Requirement 1]
- [Requirement 2]
- [Requirement 3]

## Installation
\`\`\`bash
# Installation commands
npm install [package-name]
\`\`\`

## Usage
### Basic Usage
\`\`\`javascript
// Code example
const example = new Example();
example.doSomething();
\`\`\`

### Advanced Usage
\`\`\`javascript
// More complex example
const advancedExample = new AdvancedExample({
  option1: 'value1',
  option2: 'value2'
});
\`\`\`

## API Reference

### Function Name
**Description:** What this function does

**Parameters:**
- \`param1\` (type): Description
- \`param2\` (type): Description

**Returns:** What the function returns

**Example:**
\`\`\`javascript
// Usage example
\`\`\`

## Configuration
| Option | Type | Default | Description |
|--------|------|---------|-------------|
| \`option1\` | String | \`'default'\` | Description |
| \`option2\` | Number | \`100\` | Description |

## Troubleshooting
### Common Issues
**Issue:** [Description of issue]
**Solution:** [How to fix it]

## Contributing
Guidelines for contributing to this project...

## License
[License information]`,
    category: 'technical'
  },
  {
    id: 'creative-writing',
    name: 'Creative Writing',
    description: 'For stories, poems, and creative content',
    icon: LightBulbIcon,
    content: `# [Creative Work Title]

## [Section/Chapter Title]

[Your creative content begins here...]

[Continue with your story, poem, or creative piece...]

---
*Written on [Date]*
*Genre: [Genre]*
*Word count: [X] words*`,
    category: 'creative'
  }
];

const TemplateModal = ({ isOpen, onClose, onSelectTemplate, templates: availableTemplates = templates }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Templates', count: availableTemplates.length },
    { id: 'general', name: 'General', count: availableTemplates.filter(t => t.category === 'general').length },
    { id: 'fiction', name: 'Fiction', count: availableTemplates.filter(t => t.category === 'fiction').length },
    { id: 'academic', name: 'Academic', count: availableTemplates.filter(t => t.category === 'academic').length },
    { id: 'business', name: 'Business', count: availableTemplates.filter(t => t.category === 'business').length },
    { id: 'content', name: 'Content', count: availableTemplates.filter(t => t.category === 'content').length },
    { id: 'professional', name: 'Professional', count: availableTemplates.filter(t => t.category === 'professional').length },
    { id: 'technical', name: 'Technical', count: availableTemplates.filter(t => t.category === 'technical').length },
  ];

  const filteredTemplates = availableTemplates.filter(template => {
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-3 text-2xl font-bold text-white">
          <DocumentDuplicateIcon className="w-6 h-6 text-blue-400" />
          Choose a Template
        </div>
      }
      className="backdrop-blur-2xl bg-gradient-to-br from-black/90 via-black/90 to-zinc-900/90 border border-zinc-700 shadow-2xl rounded-2xl"
      widthClass="max-w-4xl"
    >
      <div className="space-y-6">
        {/* Search and Filter */}
        <div className="space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <DocumentTextIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-zinc-500" />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
          {filteredTemplates.map((template) => {
            const IconComponent = template.icon;
            return (
              <div
                key={template.id}
                className="p-4 bg-zinc-800/50 border border-zinc-700 rounded-lg hover:bg-zinc-700/50 hover:border-zinc-600 transition-all duration-200 cursor-pointer group"
                onClick={() => onSelectTemplate(template)}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <IconComponent className="w-8 h-8 text-blue-400 group-hover:text-blue-300 transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white text-sm mb-1 group-hover:text-blue-300 transition-colors">
                      {template.name}
                    </h3>
                    <p className="text-zinc-400 text-xs line-clamp-2">
                      {template.description}
                    </p>
                    <div className="mt-2">
                      <span className="inline-block px-2 py-1 bg-zinc-700 text-zinc-300 text-xs rounded-full">
                        {template.category}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-8">
            <DocumentTextIcon className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
            <p className="text-zinc-400">No templates found matching your criteria.</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-4 pt-4 border-t border-zinc-700">
          <Button
            onClick={onClose}
            primary={false}
            className="px-6 py-2 bg-gradient-to-br from-zinc-800 to-zinc-900 text-zinc-200 border border-zinc-700 hover:shadow-lg transition-all duration-200"
          >
            Cancel
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default TemplateModal;
export { templates }; 