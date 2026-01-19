import 'dotenv/config';
import express from 'express';
import { engine } from 'express-handlebars';
import path from 'node:path';
import transactionRoutes from './routes/transactions';
import categoryRoutes from './routes/categories';
import { categoryService } from './services/category.service';

const app = express();
const PORT = process.env.PORT || 3000;

// Handlebars setup
app.engine(
  'handlebars',
  engine({
    extname: '.handlebars',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views', 'layouts'),
    partialsDir: path.join(__dirname, 'views', 'partials'),
    helpers: {
      formatDate: (date: Date) => {
        return new Date(date).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        })
      },
      eq: (a: unknown, b: unknown) => a === b,
      abs: (num: number) => Math.abs(Number(num)).toFixed(2),
      json: (context: unknown) => JSON.stringify(context)
    }
  })
);

app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

app.use('/bootstrap', express.static(path.join(__dirname, '../node_modules/bootstrap/dist')));
app.use(
  '/bootstrap-icons',
  express.static(path.join(__dirname, '../node_modules/bootstrap-icons/font'))
);

app.use(
  '/chartjs',
  express.static(
    path.join(__dirname, '../node_modules/chart.js/dist')
  )
);

app.use('/', transactionRoutes);
app.use('/categories', categoryRoutes);

categoryService.seedDefaults().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
