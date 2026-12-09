import ai from "../services/aiService.js";

export const askGemini =async (req, res) => {
    try{
        //Get question from frontend
        const { question } = req.body;

        //check question 
        if(!question || typeof question !== 'string' || question.trim() === ''){
            return res.status(400).json({
                message:"Please enter a valid question"
            });
        }

        if (!ai) {
            return res.status(503).json({
                success: false,
                message: "AI service is not configured"
            });
        }

        //send question to gemini 
        const response = await ai.models.generateContent({
            model: "gemini-2.0-flash",
            contents: question.trim()
        });

        //Get AI answer 
        const answer =response.text;

        //send answer to frontend
        return res.status(200).json({
            success :true,
            answer
        });

    }
    catch(error){
        console.error("Gemini error :",error.message);

        return res.status(500).json({
            success : false,
            message : "Unable to generate AI response"
        })
    }
};