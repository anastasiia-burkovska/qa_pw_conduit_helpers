import { test } from '@playwright/test';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';

let viewArticlePage;
let article;

test.beforeEach(async ({ page }) => {
  viewArticlePage = new ViewArticlePage(page);
  article = generateNewArticleData(1);
  const user = generateNewUserData();

  await test.step(`Sign up a new user`, async () => {
    await signUpUser(page, user);
  });
});

test('Create an article with required fields', async ({ page }) => {
  await test.step(`Create the article`, async () => {
    await createNewArticle(page, article);
  });

  await test.step(`Check the article title`, async () => {
    await viewArticlePage.assertArticleTitleIsVisible(article.title);
  });
  await test.step(`Check the article text`, async () => {
    await viewArticlePage.assertArticleTextIsVisible(article.text);
  });
  await test.step(`Check the tag is shown`, async () => {
    await viewArticlePage.assertArticleTagIsVisible(article.tags[0]);
  });
});
