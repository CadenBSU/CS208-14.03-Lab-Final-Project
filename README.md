# Final Project Website

Website I made for "Downtown Donuts" for my final project in CS208.

## Credits
- [Inspiration website](https://mannasdonuts.com/)
- [Lorem text generator](https://www.geeksforgeeks.org/javascript/create-your-own-lorem-ipsum-using-html-css-and-javascript/)
- [Logo Image](https://www.carstickers.com/products/stickers/food-beverage-stickers/fast-food-stickers/marketplace/retro-donut-sticker/)



## Database Setup

1. Install MariaDB and start the server

```bash
./setup_scripts/install_db.sh
```

Use the following for questions that the script asks:

- Switch to unix_socket authentication [Y/n] n
- Change the root password? [Y/n] Y
  - Set the password to 12345
- Remove anonymous users? [Y/n] Y
- Disallow root login remotely? [Y/n] Y
- Remove test database and access to it? [Y/n] Y
- Reload privilege tables now? [Y/n] Y

Test to make sure the db is running:

```bash
sudo service mariadb status
```

2. Create the initial tables

```bash
sudo mysql -u root -p < ./setup_scripts/create_demo_table.sql
```

Check to make sure the tables were created correctly ("commentsDatabase" should be present)
```bash
mysql -u root -p -e 'show databases;'
```

```
+--------------------+
| Database           |
+--------------------+
| commentsDatabase   |
| cs208demo          |
| information_schema |
| mysql              |
| performance_schema |
| sys                |
+--------------------+
```


## Node.js Setup

```bash
npm install
npm start
```