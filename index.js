const express = require('express'), app = express();
const nedb = require('nedb-promises'), db = nedb.create('hitsDb.jsonl');

app.use(express.static('public'));

app.get('/hits/:pageID', async (req, res) => {
    const pageID = req.params.pageID;
    let doc = await db.find({page: pageID});

    if (doc.length === 0) {
        await db.insertOne({page:pageID , hits: 1 });
        res.json({ hits: 1 });

    } else {
        let hit = doc[0].hits + 1;
        await db.updateOne(
            {page: pageID },
            {$set: {hits: hit}}
        );
        res.json({hits: hit});
    }
});

app.listen(3000, () => {
  console.log('Listening at http://localhost:3000/');
});



