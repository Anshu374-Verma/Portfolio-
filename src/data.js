export const profile = {
  name: 'Anshu Verma', email: 'anshuverma77038@gmail.com',
  location: 'Sultanpur, Uttar Pradesh, India',
  github: 'https://github.com/Anshu374-Verma?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/anshu-verma-49b484362/',
  resume: './assets/Anshu_Verma_Resume.pdf', photo: './assets/anshu.webp',
};
const repo = 'https://github.com/Anshu374-Verma/';
export const projects = [
  {
    title:'Customer Behaviour Analysis', type:'End-to-end analytics', date:'Nov 2026', image:'/assets/customer.jpg', category:'End-to-end', 
    overview:'An end-to-end analytics project exploring customer purchasing behaviour and the drivers behind customer KPIs.',
    tools:['Python','SQL','Power BI','Pandas','NumPy','DAX'],
    problem:'Understand how customers shop and identify patterns that can inform targeted business decisions.',
    insights:['Analyzed purchasing patterns across customer segments.','Used data cleaning and exploratory analysis to prepare reliable data.','Combined SQL joins and aggregations with interactive KPI reporting.'],
    github:repo+'CUSTOMER_BEHAVIOUR-PROJECT-USING-PYTHON-SQL-POWER-BI-', live:'',
  },
  {
    title:'Motorola Mobile Sales Analysis', type:'Sales intelligence', date:'Dec 2026', image:'/assets/motorola.jpg', category:'Power BI',
    overview:'An interactive Power BI dashboard for monitoring mobile sales performance and business KPIs.',
    tools:['Power BI','DAX','Power Query','Excel'],
    problem:'Make it easier to monitor sales, transaction volume and demand across products and locations.',
    insights:['Tracked total sales, transactions and quantity sold.','Compared brand, model and city-level sales performance.','Built interactive KPI views to explore sales patterns.'],
    github:repo+'Mobile-Sales_Motorola',live:'',
  },
  {
    title:'E-Commerce Sales Analytics', type:'Business intelligence', date:'Dec 2026', image:'/assets/ecommerce.jpg',category:'Power BI',
    overview:'A business intelligence dashboard transforming raw e-commerce data into clear sales and performance insights.',
    tools:['Power BI','Microsoft Excel','Data Cleaning'],
    problem:'Turn raw e-commerce records into consistent performance reporting for business decision-making.',
    insights:['Cleaned and transformed raw e-commerce records.','Explored sales performance and business trends.','Created interactive views to make business insights accessible.'],
    github:repo+'Ecommerce-dashboard',live:'',
  },
  {
    title:'Snapchat Content & Audience Analytics',type:'Audience intelligence',image:'/assets/snapchat.jpg',category:'Power BI',
    overview:'An audience and content performance dashboard tracking reach, views, impressions and engagement.',
    tools:['Power BI','Data Visualization','KPI Tracking'],
    problem:'Understand which content formats engage audiences and how audience demographics vary.',
    insights:['The project dataset reports 12M reach, 10M views and 16M impressions.','Story content accounted for 43.78% of engagement in the analysis.','Compared audience demographics and content performance trends.'],
    github:repo+'Snapchat-Content-Performance-Audience-Analytics-Dashboard',live:'',
  }
];
export const skills=[
 ['Programming',['Python','SQL','C++']],
 ['Python Libraries',['Pandas','NumPy','Matplotlib','Seaborn']],
 ['Databases',['MySQL','PostgreSQL']],
 ['Business Intelligence',['Power BI','Microsoft Excel','DAX','Power Query']],
 ['Analytics',['Data Cleaning','Data Transformation','EDA','Statistical Analysis','Trend Analysis','Customer Analysis','KPI Tracking']],
 ['Tools & Workflow',['Jupyter Notebook','VS Code','MySQL Workbench','Git','GitHub']]
];
export const experience=[
 {role:'Data Science Intern',company:'EISystems Technology',items:['Preprocessed, cleaned and visualized datasets using Python, Pandas and NumPy.','Performed exploratory data analysis.','Developed a traffic congestion prediction project with Python and Scikit-learn.'],certificate:'https://www.linkedin.com/in/anshu-verma-49b484362/overlay/1786690755071/single-media-viewer/?profileId=ACoAAFogdbcBCAQxVB_xTHVZYPSK9c1dXC90DmY'},
 {role:'Data Analytics Virtual Experience',company:'Deloitte (Forage)',items:['Completed practical data analytics tasks.','Analyzed datasets and identified trends.','Generated actionable business insights.']}
];
