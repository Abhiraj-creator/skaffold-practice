import express from 'express';
import morgan from 'morgan';

const app = express();
app.use(morgan('dev'));

app.get('/', (req, res) => {
    const noti = {
        id: 1,
        message: 'You have a new notification!',
    };

    res.send(noti);;
});

// app.get('/api/notifications', (req, res) => {
   
// });

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
