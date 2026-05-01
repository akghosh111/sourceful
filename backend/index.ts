import express from "express";

const app = express();

app.use(express.json());

app.post("/source_ask", async (req, res) => {
    // step-1: get the query from the user

    // step-2: make sure user has access/credits to hit the endpoint

    // step-3: check if we have web search indexed for a similar query

    // step-4: web search to gather resources

    // step-5: do some context engineering on the prompt + web search sources

    // step-6: hit the LLM & stream back the response

    // step-7: also stream back the sources and the follow up questions (which we can get from another parallel LLM call)

    // step-8: close the event stream
});

app.listen(3000, () => {
    console.log("App running on port 3000")
});