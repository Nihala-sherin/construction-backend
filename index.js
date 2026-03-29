//import express(for server) and cors(for connecting front-end)
const express = require("express")
const cors = require("cors")
const bcrypt= require('bcrypt')
const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")
const Commondata = require("./models/common")
const Admin = require('./models/admin')
const newClient = require('./models/newclient')
const Employees = require("./models/employees")
const Worker = require("./models/workers")
const Project = require("./models/project")
const Feedback = require("./models/feedback")
const Projectdocs = require("./models/projectdocs")
const Projectplan = require("./models/projectplan")
const Suggestion = require("./models/suggestion")
const Contractordocs = require("./models/contractordocs")
const NotifiedProjs = require("./models/notifiedproj")
const Concerns = require("./models/concerns")
const AssignWorker = require("./models/assignworker")
const WorkerAttendance = require("./models/wrkrattendance")
const ProjectProgress = require("./models/projprogress")
const multer = require('multer');
const path = require('path');



//calling server and cors
const app = express()
app.use(express.json())
//connecting front end with server
app.use(cors(
    {origin:["http://localhost:3000"]}
))

app.listen(8000,()=>{
    console.log("server running");
})

//connecting database
mongoose.connect("mongodb://localhost:27017/Myconstruction")




//uploading files
const storage = multer.diskStorage({
    destination: './uploads/',


    filename: function(req, file, cb) {
      cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
  });
 
  


  const upload = multer({ storage: storage });


//-----------------------------REGISTER------------------------------------------------------------------------//


//...................
    //register for client
//....................

app.post('/clientreg', upload.single('photo'), async (req, res) => {
    const { id, username, password, name, email, gender, house, place, post, pin, phone, aadhar } = req.body;
    const photo = req.file.filename; 
  
    try {
      // Check if username already exists
      const existingUser = await Commondata.findOne({ username });
      if (existingUser) {
        return res.json({ status: 'Username already exists' });
      }
  
      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);
  
      // Create commondata entry
      const commondata = await Commondata.create({ username, password: hashedPassword });
  
      // Create newClient entry
      await newClient.create({
        commondetails: commondata._id,
        id,
        name,
        email,
        gender,
        photo:photo,
        house,
        place,
        post,
        pin,
        phone,
        aadhar
      });
  
      res.json({ status: 'Ok' });
    } catch (error) {
      console.error(error.message);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });


//.................
    //register employee
//.................
app.post("/employeereg", upload.fields([{ name: 'photo' }, { name: 'certificate' }]), async (req, res) => {
    const { id, name, username, password, role, email, phone, gender, age, place, post, pin, qualification, experience } = req.body;
    const photo = req.files?.photo ? req.files.photo[0] : null;// Get the photo file
    const certificate = req.files?.certificate?req.files.certificate[0]:null; 

    try {
        // Check if the username already exists
        const existingUser = await Commondata.findOne({ username: username });
        if (existingUser) {
            return res.json({ status: "Username already exists" });
        }

        // Hash the password
        const hash = await bcrypt.hash(password, 10);

        // Create common data
        const commondata = await Commondata.create({ username, password: hash, role });

        // Create employee data
        const employeeData = await Employees.create({
            id,
            commondetails: commondata._id,
            role,
            name,
            email,
            password: hash,
            phone:phone?Number(phone):undefined,
            gender,
            age:age?Number(age):undefined,
            place,
            post,
            pin:pin?Number(pin):undefined,
            photo: photo?photo.path:null, 
            qualification,
            certificate: certificate?certificate.filename:null,
            experience
        });

        res.json({ status: "Ok" });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: "Internal Server Error" }); 
    }
});


//...................
    //register admin
//...................
app.post("/register",async(req,res)=>{
    const {username,password,role} = req.body
    try{
        const existinguser = await Commondata.findOne({
            username:username
        })
        if (existinguser){
            return res.json({status:"username already exist"})
        }
        const hash = await bcrypt.hash(password,10)
        const commondata = await Commondata.create({username,password:hash,role})
        const admindata = await Admin.create({
            commondetails:commondata._id

        })
        res.json({status:"Ok"})
    }
    catch (error){
        console.error(error.message)
        res.json(error)
    }
})


//...................
    //register workers
//...................
app.post('/workerreg', upload.single('photo'), async (req, res) => {
    const {id,name,house,place,post,pin,gender,age,email,Phone,worktype,aadhaar}=req.body
    const photo = req.file.filename; 
  
    try {
      // Check if username already exists
      const existingUser = await Worker.findOne({ aadhaar:aadhaar});
      if (existingUser) {
        return res.json({ status: 'Username already exists' });
      }
  
  
      // Create newClient entry
      await Worker.create({
        id,name,house,place,post,pin,gender,age,email,Phone,photo:photo,worktype,aadhaar
      });
  
      res.json({ status: 'Ok' });
    } catch (error) {
      console.error(error.message);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });


//----------------------------------------------------------------------------------------------------------------------

//----------------------------- LOGIN ------------------------------------------------------------------------//

app.post("/",(req,res)=>{
    const {username,password} = req.body
    Commondata.findOne({username:username})
    .then(user=>{
        if(user){
            bcrypt.compare(password,user.password,(err,response)=>{
                if(response){
                    const token = jwt.sign({username:user.username,role:user.role},"jwtsecretkey",{expiresIn:"1d"})
                    return res.json({Status:"success",role:user.role,username:user.username,id:user._id})
                }
                else{
                    return res.json("Password incorrect")
                }
            })
        }
        else{
            return res.json("username doesnot exist")
        }
    })
})
//--------------------------------------------------------------------------------------------------------------------


//----------------------------- WORKERS ------------------------------------------------------------------------//

//...................
    //LIST workers
//....................
// getting workers on supervisorpanel


app.get("/workers",async(req,res)=>{

    try{
        const workers =await Worker.find({})
    res.json(workers)
    }
    catch(error){
        console.error("error fetching workers",error)
        res.status(500).json({error:'server error'})
    }

})


//...................
    //edit worker
//....................
//GET a particular worker
app.get('/partiworker/:id', async (req, res) => {
    try {
      const collectionId = req.params.id;
      const worker = await Worker.findOne({ id: collectionId })
      if (!worker) {
        return res.status(404).json({ error: 'worker not found' });
      }
      res.json({ worker });
    } catch (error) {
      console.error('Error fetching worker:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

// updating worker
app.put('/editworker/:id', upload.single('photo'), async (req, res) => {
    const {id,name,house,place,post,pin,gender,age,email,Phone,worktype,aadhaar}=req.body
    try {
        // Find the worker by id
        const worker = await Worker.findOne({ id });
        if (worker) {
                // Update worker model
                worker.name = name;
                worker.house = house;
                worker.place = place;
                worker.post = post;
                worker.pin = pin;
                worker.gender = gender;
                worker.post = post;
                worker.age = age;
                worker.email = email;
                worker.Phone= Phone;
                worker.worktype=worktype
                worker.aadhaar=aadhaar

                // Check if photo file exists in the request
                if (req.file) {
                    // Update photo path
                    worker.photo = req.file.filename;
                }

              
                await worker.save();

                // Send success response
                return res.status(200).json({
                    statuscode: 200,
                    message: "Worker updated successfully"
                });
            
        } else {
            // worker not found
            return res.status(404).json({
                statuscode: 404,
                message: "Worker not found"
            });
        }
    } catch (error) {
        // Handle server error
        console.error('Error updating Worker', error);
        return res.status(500).json({
            statuscode: 500,
            message: "Server error"
        });
    }
});


//...................
    //DELETE worker
//....................
const deleteworker = (id)=>{
    return Worker.findOneAndDelete({id})
    .then((worker)=>{
        if(worker){
            return {statuscode:200,message:"deleted successfully"}
        }
        else{
            return{
                statuscode:400,message:"worker not found"
            }
        }

    })
    .catch((error=>{
        console.error("error",error)
        return{
            statuscode:500,message:"server error"
        }
    }
    ))
}
app.delete("/deleteworker/:id",(req,res)=>{
    const {id} = req.params
    deleteworker(id)
    .then((worker)=>{
        res.status(worker.statuscode).json(worker)
    })
})

//------------------------------------------------------------------------------------------------------------------------------------------------------

//----------------------------- ADMIN ------------------------------------------------------------------------//

//...................
    //GET Clients on admin page
//....................
app.get("/clients",async(req,res)=>{

    try{
        const clients   =await newClient.find({}).populate("commondetails")
    res.json(clients)
    }
    catch(error){
        console.error("error fetching clients",error)
        res.status(500).json({error:'server error'})
    }

})


//...................
    //GET Employees on admin page
//....................
app.get("/employees",async(req,res)=>{
    try{
        const employees = await Employees.find({}).populate("commondetails")
        res.json(employees)
    }
    catch(error){
        console.error("error fetching employees",error)
        res.status(500).json({error:'server error'})
    }
})

//...................
    //DELETE CLIENT from list
//....................
const deleteclient =(id)=>{
    return newClient.findOneAndDelete({id})

    .then((client)=>{
        if(client){

            return{
                statuscode:200,message:"deleted successfully"
            }

        }
        else{
            return{
                statuscode:400,message:"client not found"
            }
        }
    })
    .catch((error=>{
        console.error("error",error)
        return{
            statuscode:500,message:"server error"
        }
    }))
}
app.delete("/deleteclient/:id",(req,res)=>{
    const {id} = req.params
    deleteclient(id)
    .then((client)=>{
        res.status(client.statuscode).json(client)

    })
})

//...................
    //DELETE Employees from list
//....................
const deleteemployee = (id)=>{
    return Employees.findOneAndDelete({id})
    .then((employee)=>{
        if(employee){
            return {statuscode:200,message:"deleted successfully"}
        }
        else{
            return{
                statuscode:400,message:"employee not found"
            }
        }

    })
    .catch((error=>{
        console.error("error",error)
        return{
            statuscode:500,message:"server error"
        }
    }
    ))
}
app.delete("/deleteemployee/:id",(req,res)=>{
    const {id} = req.params
    deleteemployee(id)
    .then((employee)=>{
        res.status(employee.statuscode).json(employee)
    })
})

//...................
    //EDIT a particular Employee
//....................

//get a particular employee
app.get("/getemployee/:id",async(req,res)=>{
    try{
        const emp = await Employees.findOne({id:req.params.id}).populate("commondetails")
        if(emp){
            res.status(200).json(emp)
        }
        else{
            res.status(400).json({error:'employee not found'})
        }
    }
    catch(error){
        console.error('error fetching employee',error)
        res.status(500).json({error:'server error'})
    }
})

//Editing employee in db
// update employee    

app.post("/updateemployee", upload.fields([{ name: 'photo' }, { name: 'certificate' }]), async (req, res) => {
    const { id, role, name, username, email, age, gender, phone, experience, qualification, house, place, post, pin } = req.body;

    try {
        // Find the employee by id
        const emp = await Employees.findOne({ id });
        if (emp) {
            // Find the common details of the employee
            const employee = await Commondata.findById(emp.commondetails);
            if (employee) {
                // Update employee model
                emp.name = name;
                emp.email = email;
                emp.age = age;
                emp.gender = gender;
                emp.phone = phone;
                emp.experience = experience;
                emp.qualification = qualification;
                emp.house = house;
                emp.place = place;
                emp.post = post;
                emp.pin = pin;

                // Check if photo file exists in the request
                if (req.files['photo'] && req.files['photo'].length > 0) {
                    // Update photo path
                    emp.photo = req.files['photo'][0].path;
                    
                }

                // Check if certificate file exists in the request
                if (req.files['certificate'] && req.files['certificate'].length > 0) {
                    // Update certificate path
                    emp.certificate = req.files['certificate'][0].path;
                }

                // Update common model
                employee.role = role;
                employee.username = username;

                // Save changes to the database
                await employee.save();
                await emp.save();

                // Send success response
                return res.status(200).json({
                    statuscode: 200,
                    message: "Employee updated successfully"
                });
            } else {
                // Employee not found in commondata collection
                return res.status(404).json({
                    statuscode: 404,
                    message: "Employee not found"
                });
            }
        } else {
            // Employee not found in Employees collection
            return res.status(404).json({
                statuscode: 404,
                message: "Employee not found"
            });
        }
    } catch (error) {
        // Handle server error
        console.error('Error updating employee', error);
        return res.status(500).json({
            statuscode: 500,
            message: "Server error"
        });
    }
});


//...................
    //ADD PROJECT
//....................
app.post('/addproject', upload.array('projectdocuments', 5), async (req, res) => {
    const { id, name, location, description, duration, date, clientid,engineerid } = req.body;
    const projectdocuments = req.files.map(file => file.path);
  
    try {
      const existingProject = await Project.findOne({ name });
  
      if (existingProject) {
        return res.json({ status: 'Project already exists' });
      }
  
      const project = await Project.create({
        id, name, location, description, projectdocuments, duration, date, clientid,engineerid,
      });
  
      res.json({ status: 'ok' });
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: 'Server error' });
    }
  });


//getting engineers on project form list
app.get("/engineers", async (req, res) => {
    try {
      const engineers = await Employees.find({ role: "Engineer" }).populate("commondetails");
      res.json(engineers);
    } catch (error) {
      console.error("Error fetching engineers", error);
      res.status(500).json({ error: 'Server error' });
    }
});


//...................
    //LIST PROJECTS
//....................
app.get('/projects', async (req, res) => {
    try {
      let query = {};
  
      if (req.query.date) {
        const date = new Date(req.query.date);
        const year = date.getFullYear();
        const month = date.getMonth();
        const day = date.getDate();
        query.date = { $gte: new Date(year, month, day), $lt: new Date(year, month, day + 1) };
      }
  
      if (req.query.month) {
        const month = parseInt(req.query.month); // Parse month to integer
        const year = new Date().getFullYear(); // Current year
        const firstDayOfMonth = new Date(year, month - 1, 1);
        const lastDayOfMonth = new Date(year, month, 0); // Last day of the month
        query.date = { $gte: firstDayOfMonth, $lte: lastDayOfMonth };
      }
  
      if (req.query.location) {
        query.location = req.query.location;
      }
  
      const projects = await Project.find(query).populate('clientid').populate('engineerid');
      res.json(projects);
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });


//...................
    //EDIT a particular PROJECT
//....................

//get a particular project
app.get('/getproject/:id', async (req, res) => {
    try {
      const collectionId = req.params.id;
      const project = await Project.findOne({ id: collectionId })
      if (!project) {
        return res.status(404).json({ error: 'project not found' });
      }
      res.json({ project });
    } catch (error) {
      console.error('Error fetching project:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

//updating project
app.put('/editproject/:id', upload.single('projectdocuments'), async (req, res) => {
    const {id,clientid,engineerid,date,name,location,description,duration}=req.body
    try {
        // Find the project by id
        const project = await Project.findOne({ id })
        if (project) {
                // Update project model
                project.name=name;
		        project.date=date;
                project.clientid=clientid;
                project.engineerid=engineerid;
                project.location=location;
                project.description=description;
                project.duration=duration;                
// Check if photo file exists in the request
                if (req.file) {
                    // Update photo path
                    project.projectdocuments = req.file.path;
                }

              
                await project.save();

                // Send success response
                return res.status(200).json({
                    statuscode: 200,
                    message: "Project updated successfully"
                });
            
        } else {
            // project not found
            return res.status(404).json({
                statuscode: 404,
                message: "Project not found"
            });
        }
    } catch (error) {
        // Handle server error
        console.error('Error updating Project', error);
        return res.status(500).json({
            statuscode: 500,
            message: "Server error"
        });
    }
});


//...................
    //DELETE a PROJECT
//....................
const deleteproject = (id)=>{
    return Project.findOneAndDelete({id})
    .then((project)=>{
        if(project){
            return {statuscode:200,message:"deleted successfully"}
        }
        else{
            return{
                statuscode:400,message:"project not found"
            }
        }

    })
    .catch((error=>{
        console.error("error",error)
        return{
            statuscode:500,message:"server error"
        }
    }
    ))
}
app.delete("/deleteproject/:id",(req,res)=>{
    const {id} = req.params
    deleteproject(id)
    .then((project)=>{
        res.status(project.statuscode).json(project)
    })
})


//...................
    //VIEW Verified PROJECTS on ADMIN Page
//....................
// admin seeing verified projects
app.get('/verifiedprojectsbyadmin', async (req, res) => {
    try {
        const acceptedProjects = await Project.find({status: 'accepted' })
            .populate('engineerid')
            .populate('supervisorid')
            .populate('contractorid')
        res.json(acceptedProjects);
    } catch (error) {
        console.error('Error fetching accepted projects:', error);
        res.status(500).json({ message: 'Server error' });
    }
});


//................................
//GET DOCS uploaded by client
//................................
app.get("/documentsbyclient/:projectId", async (req, res) => {
    try {
        const projectId = req.params.projectId;
        console.log(projectId)
        const progress = await Projectdocs.find({ projectid: projectId }).populate('projectid')
        res.json(progress);
    } catch (error) {
        console.error('Error fetching progress:', error);
        res.status(500).json({ message: "Internal server error" });
    }
});
//---------------------------------------------------------------------------------------------------------------------------------------------------------



//----------------------------- CLIENT ------------------------------------------------------------------------//

//...................
//Update Profile
//...................
app.put('/editclient/:id', upload.single('photo'), async (req, res) => {
    const { id, name, username, email, gender, phone, house, place, post, pin , aadhar } = req.body;
    try {
        // Find the client by id
        const client = await newClient.findOne({ id });
        if (client) {
            // Find the common details of the client
            const commonDetails = await Commondata.findById(client.commondetails);
            if (commonDetails) {
                // Update client model
                client.name = name;
                client.email = email;
                client.gender = gender;
                client.phone = phone;
                client.house = house;
                client.place = place;
                client.post = post;
                client.pin = pin;
                client.aadhar = aadhar;

                // Check if photo file exists in the request
                if (req.file) {
                    // Update photo path
                    client.photo = req.file.filename;
                }

                // Update common details model
                commonDetails.username = username;

                // Save changes to the database
                await commonDetails.save();
                await client.save();

                // Send success response
                return res.status(200).json({
                    statuscode: 200,
                    message: "Client updated successfully"
                });
            } else {
                // Common details not found
                return res.status(404).json({
                    statuscode: 404,
                    message: "Common details not found"
                });
            }
        } else {
            // Client not found
            return res.status(404).json({
                statuscode: 404,
                message: "Client not found"
            });
        }
    } catch (error) {
        // Handle server error
        console.error('Error updating client', error);
        return res.status(500).json({
            statuscode: 500,
            message: "Server error"
        });
    }
});

//...................
    //Listing project to particular client
//....................
//(client view project and accept)

// getting client id

app.get('/particlient/:id', async (req, res) => {
    try {
      const collectionId = req.params.id;
      const client = await newClient.findOne({ commondetails: collectionId }).populate('commondetails')
      if (!client) {
        return res.status(404).json({ error: 'client not found' });
      }
      res.json({ client });
    } catch (error) {
      console.error('Error fetching client:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

//getting the project to that client
app.get('/projects/:clientId', async (req, res) => {
    const clientId = req.params.clientId;
    try {
      const projects = await Project.find({ clientid: clientId, plan: { $exists: true, $ne: null } })
                                     .populate('engineerid'); 
      res.json(projects);
    } catch (error) {
      console.error('Error fetching projects:', error);
      res.status(500).json({ message: 'Server error' });
    }
  });

// Update project status
app.put('/update-status/:projectId', async (req, res) => {
    const projectId = req.params.projectId;
    const { status } = req.body;
    
    if (!['pending', 'accepted', 'rejected'].includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
    }

    try {
        const project = await Project.findById(projectId);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        
        project.status = status;
        await project.save();
        res.sendStatus(200);
    } catch (error) {
        console.error('Error updating project status:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

//........................
//view Progress by client
//........................
// getting verified projects on progress page
app.get('/acceptedbyclient/:clientId', async (req, res) => {
    const ClientId = req.params.clientId;
    try {
        const acceptedProjects = await Project.find({ clientid: ClientId, status: 'accepted' }).populate('clientid');
        res.json(acceptedProjects);
    } catch (error) {
        console.error('Error fetching accepted projects:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

//client VIEW progress of a project 
app.get("/clientprogress/:projectId", async (req, res) => {
    try {
        const projectId = req.params.projectId;
        console.log(projectId)
        const progress = await ProjectProgress.find({ projectid: projectId }).populate('projectid')
        res.json(progress);
    } catch (error) {
        console.error('Error fetching progress:', error);
        res.status(500).json({ message: "Internal server error" });
    }
});


//.............................
//client add their documents
//.............................
app.post("/documents/:cliID", upload.single('document'), async (req, res) => {
    try {
        const { projectid, description  } = req.body;
        const clientid = req.params.cliID;
        const document = req.file.filename;

        const progress = new Projectdocs({
            projectid,
            clientid,
            description,
            document
         
        });

        const savedProgress = await progress.save();
        res.json(savedProgress);
    } catch (error) {
        console.error('Error adding progress:', error);
        res.status(500).json({ message: "Internal server error" });
    }
});

//...........................
// adding suggestion
//...........................
app.post("/suggestion/:superId/:projectid/:engid", async (req, res) => {
    try {
        const { suggestion ,date } = req.body;
        const clientid = req.params.superId;
        const projectid = req.params.projectid;
        const engineerid = req.params.engid

        const progress = new Suggestion({
            projectid,
            clientid,
            engineerid,
            suggestion,
            date
        });

        const savedProgress = await progress.save();
        res.json(savedProgress);
    } catch (error) {
        console.error('Error adding Suggestion:', error);
        res.status(500).json({ message: "Internal server error" });
    }
});

//.........................
//view REPLY to suggestion
//.........................
app.get('/replycli/:clientId', async (req, res) => {
    try {
        const clientId = req.params.clientId;
        const suggestions = await Suggestion.find({ clientid: clientId }).populate('projectid')
        res.json(suggestions);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

//---------------------------------------------------------------------------------------------------------------------------------------------------


//----------------------------- ENGINEER ------------------------------------------------------------------------//

//...................
    //GET projects on engineer panel
//....................

//------------------------------------------------------------------------------
// getting projects on enginneer dashboard


  app.get('/engineerproject/:commonDetailsId', async (req, res) => {
    const commonDetailsId = req.params.commonDetailsId;
    console.log(commonDetailsId);
    try {
        const engineer = await Employees.findOne({ commondetails:commonDetailsId }); 
        if (!engineer) {
            return res.status(404).json({ message: 'Engineer not found' });
        }
        const projects = await Project.find({ engineerid: engineer._id });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


//...................
    //ADD PLAN & EST to Project by Engineer
//....................

app.post('/projects/:id/upload', upload.fields([{ name: 'planFile', maxCount: 1 }, { name: 'estimationFile', maxCount: 1 }]), async (req, res) => {
    try {
        const { id } = req.params;
        const planFilePath = req.files['planFile'][0]; // Get path of plan file
        const estimationFilePath = req.files['estimationFile'][0]; // Get path of estimation file
        const plandescription = req.body.plandescription; // Get description from request body
       

        // Update projectdocuments array with file paths
        const updatedProject = await Project.findByIdAndUpdate(
            id,
            { 
               
                        plan: planFilePath.filename, 
                        estimation: estimationFilePath.filename,
                   
                plandescription: plandescription // Update plandescription field
            },
            { new: true }
        );

        res.json(updatedProject);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

//.....................................
// ENGINEER view VERIFIED PROJECTS
//.....................................

// getting particular engineerid

app.get('/partiengineer/:id', async (req, res) => {
    try {
      const collectionId = req.params.id;
      const engineer = await Employees.findOne({ commondetails: collectionId }).populate('commondetails')
      if (!engineer) {
        return res.status(404).json({ error: 'client not found' });
      }
      res.json({ engineer });
    } catch (error) {
      console.error('Error fetching client:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

//..................
//show VERIFIED PROJECTS(accepted by client) to Engineer 
//...................
  app.get('/accepted/:EngineerId', async (req, res) => {
    const EngineerId = req.params.EngineerId;
    try {
        const acceptedProjects = await Project.find({ engineerid: EngineerId, status: 'accepted' })
            .populate('engineerid')
            .populate('supervisorid')
            .populate('contractorid');
        res.json(acceptedProjects);
    } catch (error) {
        console.error('Error fetching accepted projects:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

//..................................
// asigning contr and suppr
//..................................

// gettting supervisors 
app.get("/supervisors", async (req, res) => {
    try {
      const supervisor = await Employees.find({ role: "Supervisor" }).populate("commondetails");
      res.json(supervisor);
    } catch (error) {
      console.error("Error fetching supervisor", error);
      res.status(500).json({ error: 'Server error' });
    }
  });


// getting contractors

  app.get("/contractors", async (req, res) => {
    try {
      const contractor = await Employees.find({ role: "Contractor" }).populate("commondetails");
      res.json(contractor);
    } catch (error) {
      console.error("Error fetching contractor", error);
      res.status(500).json({ error: 'Server error' });
    }
  });

// assigning supervisor and contractor to project

  app.put('/projects/:id/assign', async (req, res) => {
    const { id } = req.params;
    const { supervisorId, contractorId } = req.body;

    try {
        // Find the project by ID
        const project = await Project.findById(id);

        if (!project) {
            return res.status(404).json({ error: 'Project not found' });
        }

        // Update the project with the assigned supervisor and contractor
        project.supervisorid = supervisorId;
        project.contractorid = contractorId;

        // Save the updated project
        await project.save();

        res.json({ message: 'Supervisor and contractor assigned successfully' });
    } catch (error) {
        console.error('Error assigning supervisor and contractor:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

//................................
// Engineer VIEW Client Suggestion 
//................................
app.get('/suggestionseng/:engineerId', async (req, res) => {
    try {
        const engineerId = req.params.engineerId;
        const suggestions = await Suggestion.find({ engineerid: engineerId }).populate('projectid')
        res.json(suggestions);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

//.................................
//Add REPLY to sugeestion
//.................................
app.put('/reply/:id', async (req, res) => {
    const suggestionId = req.params.id;
    const { replay } = req.body;

    try {
        const suggestion = await Suggestion.findById(suggestionId);
        if (!suggestion) {
            return res.status(404).json({ message: "Suggestion not found" });
        }
        
        // Check if the suggestion already has a reply
        if (suggestion.reply) {
            return res.status(400).json({ message: "Suggestion already has a reply" });
        }

        // Update the suggestion with the reply
        suggestion.reply = replay;
        await suggestion.save();

        res.status(200).json({ message: "Reply added successfully", suggestion });
    } catch (error) {
        console.error("Error adding reply:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});


//...................
  // COMPLETED PROJECTS
//...................
//ADD COPMLETED
app.put('/projectscomplete/:projectId/complete', async (req, res) => {
    const { projectId } = req.params;

    try {
        const project = await Project.findById(projectId);

        if (!project) {
            return res.status(404).json({ error: 'Project not found' });
        }

        if (project.status !== 'accepted') {
            return res.status(400).json({ error: 'Project can only be completed when status is "accepted".' });
        }

        const updatedProject = await Project.findByIdAndUpdate(
            projectId,
            { position: 'completed' }, // Update 'position' field to 'completed'
            { new: true }
        );

        return res.json(updatedProject);
    } catch (error) {
        console.error('Error marking project as completed:', error);
        return res.status(500).json({ error: 'Server error' });
    }
});
//VIEW COMPLETED
app.get("/completed", async (req, res) => {
    try {
      const completedProjects = await Project.find({ position: 'completed' });
      res.json(completedProjects);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server Error" });
    }
  });

//---------------------------------------------------------------------------------------------------------------------------------------------------

//----------------------------- CONTRACTOR ------------------------------------------------------------------------//

//...........................................
// getting projects on Contractor dashboard
//...........................................

app.get('/contractorproject/:commonDetailsId', async (req, res) => {
    const commonDetailsId = req.params.commonDetailsId;
    console.log(commonDetailsId);
    try {
        const contractor = await Employees.findOne({ commondetails:commonDetailsId }); 
        if (!contractor) {
            return res.status(404).json({ message: 'Contractor not found' });
        }
        const projects = await Project.find({ contractorid: contractor._id });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

//....................
//ADD DOCUMENTS - Contractor 
//....................
app.post('/contractoradd/:id/upload', upload.fields([{ name: 'billFile', maxCount: 1 }, { name: 'additionalFile', maxCount: 1 }]), async (req, res) => {
    try {
        const { id } = req.params;
        const billFilePath = req.files['billFile'][0]; // Get path of plan file
        const additionalFilePath = req.files['additionalFile'][0]; // Get path of estimation file
        const billdescription = req.body.billdescription; // Get description from request body
       

        // Update projectdocuments array with file paths
        const updatedProject = await Project.findByIdAndUpdate(
            id,
            { 
               
                        bill: billFilePath.filename, 
                        additionfile: additionalFilePath.filename,
                   
                        billdescription: billdescription
            },
            { new: true }
        );

        res.json(updatedProject);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

//..............................
// VIEW concern of Supervisor on Project
//...............................
app.get('/concernscon/:contractorId', async (req, res) => {
    try {
        const contractorId = req.params.contractorId;
        const concerns = await Concerns.find({ contractorid: contractorId }).populate('projectid')
        res.json(concerns);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});


//......................
//REPLY to Concern
//......................
app.put('/concernreply/:id', async (req, res) => {
    const concernId = req.params.id;
    const { replay } = req.body;

    try {
        const concern = await Concerns.findById(concernId);
        if (!concern) {
            return res.status(404).json({ message: "Concern not found" });
        }
        
        // Check if the suggestion already has a reply
        if (concern.reply) {
            return res.status(400).json({ message: "Concern already has a reply" });
        }

        // Update the suggestion with the reply
        concern.reply = replay;
        await concern.save();

        res.status(200).json({ message: "Reply added successfully", concern });
    } catch (error) {
        console.error("Error adding reply:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});



//---------------------------------------------------------------------------------------------------------------------------------------------------


//----------------------------- SUPERVISOR ------------------------------------------------------------------------//

//..........................................
// getting projects on Supervisor dashboard
//..........................................
app.get('/supervisorproject/:commonDetailsId', async (req, res) => {
    const commonDetailsId = req.params.commonDetailsId;
    console.log(commonDetailsId);
    try {
        const supervisor = await Employees.findOne({ commondetails:commonDetailsId }); 
        if (!supervisor) {
            return res.status(404).json({ message: 'Supervisor not found' });
        }
        const projects = await Project.find({ supervisorid: supervisor._id });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

//................................
//ASSIGN WORKER TO PROJ by sup
//................................
app.post('/assignWorker/:projectId', async (req, res) => {
    const { workerId } = req.body;
    const { projectId } = req.params;

    try {
        // Find the project by ID
        const project = await Project.findById(projectId);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        // Check if the worker is already assigned to the project
        if (project.workers.includes(workerId)) {
            return res.status(400).json({ message: 'Worker is already assigned to this project' });
        }

        // Find the worker by ID
        const worker = await Worker.findById(workerId);
        if (!worker) {
            return res.status(404).json({ message: 'Worker not found' });
        }

        // Assign the worker to the project
        project.workers.push(workerId);
        await project.save();

        res.status(200).json({ message: 'Worker assigned successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

//...................
//ADD PROGRESS
//...................
app.post("/progress/:superId", upload.single('photo'), async (req, res) => {
    try {
        const { projectid, description ,date } = req.body;
        const supervisorid = req.params.superId;
        const photo = req.file.filename;

        const progress = new ProjectProgress({
            projectid,
            supervisorid,
            description,
            photo,
            date
        });

        const savedProgress = await progress.save();
        res.json(savedProgress);
    } catch (error) {
        console.error('Error adding progress:', error);
        res.status(500).json({ message: "Internal server error" });
    }
});

//...................
// addding concern
//...................
app.post("/concern/:supId/:projectid/:conid", async (req, res) => {
    try {
        const { concern ,date } = req.body;
        const supervisorid = req.params.supId;
        const projectid = req.params.projectid;
        const contractorid = req.params.conid

        const progress = new Concerns({
            projectid,
            contractorid,
            supervisorid,
            concern,
            date
        });

        const savedProgress = await progress.save();
        res.json(savedProgress);
    } catch (error) {
        console.error('Error adding Suggestion:', error);
        res.status(500).json({ message: "Internal server error" });
    }
});

//............................
//VIEW REPLY from Contractor
//............................
app.get('/concernsup/:supervisorId', async (req, res) => {
    try {
        const supervisorId = req.params.supervisorId;
        const concerns = await Concerns.find({ supervisorid: supervisorId }).populate('projectid')
        res.json(concerns);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});


//...............
//ATTENDANCE
//...............

//get projects to add attendance
app.get("/projectsup/:supervisorId", async (req, res) => {
    try {
      const projects = await Project.find({ supervisorid: req.params.supervisorId });
      res.json({ projects });
    } catch (error) {
      console.error("Error fetching projects:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

//ADD ATTENDANCE
  app.get("/addattendance/:projectId/workers", async (req, res) => {
    try {
      const project = await Project.findById(req.params.projectId);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
  
      await project.populate("workers")
  
      res.json({ workers: project.workers });
    } catch (error) {
      console.error("Error fetching workers:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });


// mark attendance

app.post("/mark-attendance/:projectId/:SuperId", async (req, res) => {
    try {
      const projectId = req.params.projectId;
      const superId = req.params.SuperId;
      const { workerId, attendance, date } = req.body;
  
    // Check if the attendance for the worker on the given date already exists
      const existingAttendance = await WorkerAttendance.findOne({
        projectid: projectId,
        workerid: workerId,
        date: date
      });
  
        // If attendance for the worker on the given date already exists, return an error
      if (existingAttendance) {
        return res.status(400).json({ message: "Attendance for this worker on this date already exists." });
      }
  
      // Create a new attendance record
      const newAttendance = new WorkerAttendance({
        projectid: projectId,
        workerid: workerId,
        supervisorid: superId,
        attendance,
        date,
      });
       // Save the attendance record to the database
      await newAttendance.save();

      // Respond with success message
      res.status(200).json({ message: "Attendance marked successfully" });
    } catch (error) {
        // Handle errors
      console.error("Error marking attendance:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

//...................
  // view attendance
//...................
  app.get('/viewattendance/:projectId', async (req, res) => {
    try {
        const { projectId } = req.params;
        const { interval, date, month } = req.query;

        let startDate, endDate;

        if (date) {
            // If date is specified, search for attendance records for that specific date
            startDate = new Date(date);
            startDate.setHours(0, 0, 0, 0); // Set to beginning of the specified date
            endDate = new Date(date);
            endDate.setHours(23, 59, 59, 999); // Set to end of the specified date
        } else if (month) {
            // If month is specified, search for attendance records for that specific month
            const [year, monthNumber] = month.split('-');
            startDate = new Date(year, monthNumber - 1, 1); // Month is 0-indexed in JavaScript Date
            endDate = new Date(year, monthNumber, 0); // Get the last day of the specified month
            endDate.setHours(23, 59, 59, 999);
        } else {
            // If neither date nor month is specified, calculate based on the provided interval
            switch (interval) {
                case 'daily':
                    // Calculate start and end dates for the current day
                    startDate = new Date();
                    startDate.setHours(0, 0, 0, 0); // Set to beginning of the day
                    endDate = new Date();
                    endDate.setHours(23, 59, 59, 999); // Set to end of the day
                    break;
                case 'weekly':
                    // Calculate start and end dates for the current week
                    startDate = new Date();
                    startDate.setHours(0, 0, 0, 0);
                    startDate.setDate(startDate.getDate() - startDate.getDay()); // Set to Sunday of the current week
                    endDate = new Date(startDate);
                    endDate.setDate(endDate.getDate() + 6); // Set to Saturday of the current week
                    endDate.setHours(23, 59, 59, 999);
                    break;
                case 'monthly':
                    // Calculate start and end dates for the current month
                    startDate = new Date();
                    startDate.setDate(1);
                    startDate.setHours(0, 0, 0, 0); // Set to beginning of the month
                    endDate = new Date(startDate);
                    endDate.setMonth(endDate.getMonth() + 1);
                    endDate.setDate(0); // Set to last day of the current month
                    endDate.setHours(23, 59, 59, 999);
                    break;
                default:
                    return res.status(400).json({ error: 'Invalid interval' });
            }
        }

        const attendanceRecords = await WorkerAttendance.find({
            projectid: projectId,
            date: { $gte: startDate, $lte: endDate }
        }).populate('workerid');

        res.json(attendanceRecords);
    } catch (error) {
        console.error('Error fetching attendance records:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});





//.....................................................................................................................................................
  // Serve static files from the 'uploads' directory
  app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
