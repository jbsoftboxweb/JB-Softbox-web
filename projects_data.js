/* EDIT THIS FILE TO MANAGE YOUR PROJECT CATALOG.
Categories: education | online-tools | software
featured: true adds a slide to the featured carousel.
latestDate: YYYY-MM-DD; newest 3 appear in Latest Projects.
categoryOrder: lower numbers appear first in a category.
categoryVisible: false hides from category shelves but keeps it in All Projects.
Use images/projects/your-image.png for project screenshots.
*/
window.JB_PROJECTS = [
/* ADD NEW PROJECT OBJECTS HERE. Copy this example and edit its details:
{
    id:"my-project", name:"My Project", description:"Short project description.",
    category:"software", image:"images/projects/my-project.png", icon:"fa-laptop-code",
    demo:"https://your-demo-url",
    github:"https://github.com/username/repository",
    featured:false, latestDate:"2026-12-23", categoryOrder:1, categoryVisible:true,
    status:"In Progress", technologies:["Python","HTML"]
},
*/

{
    id:"jb-flowcode", name:"JB FlowCode",
    description:"A browser-based visual flowchart editor that helps beginners understand programming logic through visual programming.",
    category:"education", image:"images/projects/jb_flowcode.png", icon:"fa-diagram-project",
    demo:"https://jbsoftboxweb.github.io/jb-flowcode/",
    github:"https://github.com/jbsoftboxweb/jb-flowcode",
    featured:true, latestDate:"2026-12-20", categoryOrder:1, categoryVisible:true,
    status:"In Progress", technologies:["HTML","CSS","JavaScript"]
},

{
    id:"jb-image-converter", name:"JB Image Converter",
    description:"A browser-based image conversion tool with batch processing, compression and resizing features.",
    category:"online-tools", image:"images/projects/image_converter.png", icon:"fa-images",
    demo:"https://jbsoftboxweb.github.io/JB-Image-Converter/",
    github:"https://github.com/jbsoftboxweb/jb-image-converter",
    featured:true, latestDate:"2026-12-04", categoryOrder:1, categoryVisible:true,
    status:"Completed", technologies:["HTML","CSS","JavaScript"]
},

{
    id:"jb-smart-calculator", name:"JB Smart Calculator",
    description:"An online calculator application from the JB Softbox collection.",
    category:"online-tools", image:"images/projects/smart_calculator.png", icon:"fa-calculator",
    demo:"https://jb-smart-calculator-sbe38wckchdgp2ru6rcaez.streamlit.app/",
    github:"https://github.com/jbsoftboxweb/JB-Smart-Calculator",
    featured:true, latestDate:"2026-12-13", categoryOrder:2, categoryVisible:true,
    status:"Completed", technologies:["Python","Streamlit"]
}

];
