import express from "express";
import dotenv from "dotenv";
import supabase from "./config/Supabaseclient.js";
dotenv.config();

const router = express.Router();

//GOOGLE OAUTH
router.get("/oauth/google", async(req,res)=> {
try{
    const {data,error} = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
            redirectTo: "http://localhost:3000/auth/callback",
        },
    });

    if (error) throw error;

    if(data?.url) {
       return res.redirect(data.url)
    }  else{
        return res.status(400).send({message: "No redirect URL received from Supabase"});
    }
    }  catch(error) {
        console.error("OAuth error:", error.message);
        return res.status(401).send({message: "Error during Google OAuth"});
    }
});




//GITHUB OAUTH
router.get("/oauth/github", async(req,res)=> {
    try{
        const {data,error} = await supabase.auth.signInWithOAuth({
            provider: "github",
            options: {
                redirectTo: "http://localhost:3000/auth/callback",
            },
        })

        if (error) throw error;

        if(data?.url) {
            return res.redirect(data.url)
        } else {
              return res.status(400).send({ message: "No redirect URL returned from Supabase." });
        }
        }  catch(error) {
            console.error("OAuth error:", error.message);
        return res.status(401).send({message: "Error during GitHub OAuth"});
        }
});


//LINKEDIN OAUTH
router.get("/oauth/linkedin", async(req,res)=> {
    try{
        const {data,error} = await supabase.auth.signInWithOAuth({
            provider: "linkedin_oidc",
            options: {
                redirectTo: "http://localhost:3000/auth/callback",
            },
        })

        if (error) throw error;

        if(data?.url) {
            return res.redirect(data.url);
        } else {
       return res.status(400).send({ message: "No redirect URL returned from Supabase." });
        }
        }  catch(error) {
            console.error("OAuth error:", error.message);
        return res.status(401).send({message: "Error during GitHub OAuth"});
        }




        async function signOut() {
  const { error } = await supabase.auth.signOut()
}
});

       export default router;
