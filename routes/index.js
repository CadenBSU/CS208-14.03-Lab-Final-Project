var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next){
  res.render('index', { title: 'Downtown Donuts', generateText: generateText });
});

router.get('/about', function(req, res, next){
  res.render('about', { title: 'About Us', generateText: generateText });
});

router.get('/menu', function(req, res, next){
  res.render('menu', { title: 'Menu', generateText: generateText });
});

router.get('/order', function(req, res, next){
  res.render('order', { title: 'Order', generateText: generateText });
});

router.get('/comments', function(req, res, next){
  const db = req.db;
  db.query('SELECT id, content, author, post_date FROM comments ORDER BY post_date DESC', (err, results) => {
    if (err) {
      console.error('Error loading comments:', err);
      return res.render('comments', { title: 'Comments', comments: [] });
    }
    res.render('comments', { title: 'Comments', comments: results });
  });
});

//Dummy word generation code from geeksforgeeks.org
function generateText(paragraphs, wordsPerParagraph) {
    const loremIpsumArray = new Array(paragraphs).fill("");
    for (let i = 0; i < paragraphs; i++) {
        const words = generateWords(wordsPerParagraph);
        loremIpsumArray[i] = words;
    }
    return loremIpsumArray.join("\n");
}
function generateWords(numWords) {
    const loremIpsumText = `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Diam in arcu cursus euismod quis viverra nibh. Nunc aliquet bibendum enim facilisis gravida neque convallis a cras. Sagittis purus sit amet volutpat consequat mauris. Duis ultricies lacus sed turpis tincidunt id. Consequat interdum varius sit amet mattis vulputate. Enim sed faucibus turpis in eu. Ridiculus mus mauris vitae ultricies leo integer malesuada nunc vel. Nulla pharetra diam sit amet nisl suscipit. Lobortis elementum nibh tellus molestie nunc non blandit massa enim. Dis parturient montes nascetur ridiculus mus. Justo nec ultrices dui sapien eget. Enim tortor at auctor urna nunc. Dictumst quisque sagittis purus sit amet volutpat consequat mauris nunc.`;
    const words = loremIpsumText.split(" ");
    let result;
    if (numWords <= words.length)
        result = words.slice(0, numWords).join(" ");
    else
        result = words.join(" ");
    return "    " + result;
}

router.post('/comments', function(req, res, next) {
  const { author, content } = req.body;
  if (!content || content.trim() === '' || !author || author.trim() === '') {
    return res.redirect('/comments');
  }
  const db = req.db;
  db.query('INSERT INTO comments (content, author) VALUES (?, ?)', [content, author], (err, result) => {
    if (err) {
      console.error('Error inserting comment:', err);
      return res.redirect('/comments');
    }
    res.redirect('/comments');
  });
});

module.exports = router;