async function getData(input){
    const response = await fetch("http://localhost:11434/api/chat",{
        method : 'POST',
        headers : { "Content-type" :"application/json"},

        body : JSON.stringify({
            model : "llama3.1:8b",
            messages : [
                {
                    role : "system",
                    content : "You are very good in explainig the thing in very detial and in very simple language. So explain the things in very simple languages for begineers.Don't anyhting else just give the explanation only."
                },
                {
                    role : "user",
                    content : input
                }
            ],
            stream : false
        })
    })

    const explanation = await response.json();
    
    const secondResponse = await fetch("http://localhost:11434/api/chat",{
        method : "POST",
        headers : {"Content-type" : "application/json"},
        body : JSON.stringify({
            model : "llama3.1:8b",
            messages : [
                {
                    role : "system",
                    content : "You are text summaizer bot show summazrize this given article in just 5 bullet points in very simple language and consider the only relavant information from it. Give the output only summary in 5 bullet point and nothing else."
                },
                {
                    role : "user",
                    content : explanation.message.content
                }
            ],
            stream : false
        })
    })

    const summary = await secondResponse.json();
    console.log(summary.message.content);
}

getData("Explain election system in india");