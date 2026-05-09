import express from 'express';
import morgan from 'morgan';

const app=  express();
app.use(morgan('dev'));

app.get('/',(req,res)=>{
    res.send('Hello World!');
})
app.get('/api', (req, res) => {
    res.send('core service API endpoint');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
