import "./Company.css";

function MarutiSuzuki() {
  return (
    <div className="company-container">
      <a href="https://www.marutisuzuki.com/" target="_"><h1>Maruti Suzuki</h1></a>
      <h4>Maruti Suzuki is an Indian car making company</h4>
      <p>At MS, I worked on creating a application named ServizApp from scratch. This app initself is a one stop shop for 
        warranty applications, servicing workflow application, new registration application etc.
        We made this app in phases and used most basic frameworks, Springboot(DI), Next.js, PostgreSQL, SQLite, RabbitMQ.
        This was one of the projects where I worked with confidential data and real time due dates, 
        impacting business as we make the app.
        I worked in a team of 10, 3 backend developers, 3 frontend developers, 2 fullstack developers and 2 QA/UAT testers.
        We worked in a secure environment provided by MS and worked in a docker based setup, launched the services we 
        made via kubernetes and kept every thirdparty service used inhouse.
      </p>
      <p>
        PS: In this company everyone in the email addressed me as Srinath-san, was confused at first then I realised that  
        Suzuki is the parent company and they adhere to Japanese customs, something new... tbh liked it.
      </p>
    </div>
    
  );
}

export default MarutiSuzuki;