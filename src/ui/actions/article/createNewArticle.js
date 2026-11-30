import { CreateArticlePage } from '../../pages/article/CreateArticlePage';
import { HomePage } from '../../pages/HomePage';
import { test } from '@playwright/test';

export async function createNewArticle(page, article) {
  const createArticlePage = new CreateArticlePage(page);
  const homePage = new HomePage(page);

  await test.step(`Open the 'New Article' page`, async () => {
    await homePage.clickNewArticleLink();
  });

  await test.step(`Enter the article title`, async () => {
    await createArticlePage.fillTitleField(article.title);
  });

  await test.step(`Enter the article description`, async () => {
    await createArticlePage.fillDescriptionField(article.description);
  });

  await test.step(`Enter the article text`, async () => {
    await createArticlePage.fillTextField(article.text);
  });

  for (const tag of article.tags) {
    await test.step(`Add the '${tag}' tag`, async () => {
      await createArticlePage.fillTagField(tag);
    });
  }

  await test.step(`Publish the article`, async () => {
    await createArticlePage.clickPublishArticleButton();
    await page.waitForURL(/\/article\//);
  });
}
