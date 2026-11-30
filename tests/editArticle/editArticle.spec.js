import { test } from '@playwright/test';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import { editArticle } from '../../src/ui/actions/article/editArticle';
import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { EditArticlePage } from '../../src/ui/pages/article/EditArticlePage';
import {
  DESCRIPTION_CANNOT_BE_EMPTY,
  TEXT_CANNOT_BE_EMPTY,
  TITLE_CANNOT_BE_EMPTY,
} from '../../src/ui/constants/articleErrorMessages';

let viewArticlePage;
let editArticlePage;

test.beforeEach(async ({ page }) => {
  viewArticlePage = new ViewArticlePage(page);
  editArticlePage = new EditArticlePage(page);
  const user = generateNewUserData();

  await test.step(`Sign up a new user`, async () => {
    await signUpUser(page, user);
  });
});

test('Edit an article title', async ({ page }) => {
  const article = generateNewArticleData();
  await test.step(`Create the article`, async () => {
    await createNewArticle(page, article);
  });

  article.title = 'New article title';
  await test.step(`Update the article`, async () => {
    await editArticle(page, article);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Check the article title`, async () => {
    await viewArticlePage.assertArticleTitleIsVisible('New article title');
  });
});

test('Edit an article description', async ({ page }) => {
  const article = generateNewArticleData();
  await test.step(`Create the article`, async () => {
    await createNewArticle(page, article);
  });

  article.description = 'New article description';
  await test.step(`Update the article`, async () => {
    await editArticle(page, article);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Open the article editor`, async () => {
    await viewArticlePage.clickEditArticleButton();
  });
  await test.step(`Check the article description`, async () => {
    await editArticlePage.assertDescriptionFieldHasValue(
      'New article description',
    );
  });
});

test('Edit an article text', async ({ page }) => {
  const article = generateNewArticleData();
  await test.step(`Create the article`, async () => {
    await createNewArticle(page, article);
  });

  article.text = 'New article text';
  await test.step(`Update the article`, async () => {
    await editArticle(page, article);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Check the article text`, async () => {
    await viewArticlePage.assertArticleTextIsVisible('New article text');
  });
});

test('Add a tag to an article without tags', async ({ page }) => {
  const article = generateNewArticleData();
  await test.step(`Create the article`, async () => {
    await createNewArticle(page, article);
  });

  article.tags = ['newtag'];
  await test.step(`Update the article`, async () => {
    await editArticle(page, article);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Check the tag is shown`, async () => {
    await viewArticlePage.assertArticleTagIsVisible('newtag');
  });
});

test('Add a tag to an article with tags', async ({ page }) => {
  const article = generateNewArticleData(1);
  const oldTag = article.tags[0];
  await test.step(`Create the article`, async () => {
    await createNewArticle(page, article);
  });

  article.tags = [oldTag, 'newtag'];
  await test.step(`Update the article`, async () => {
    await editArticle(page, article);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Check the tag is shown`, async () => {
    await viewArticlePage.assertArticleTagIsVisible(oldTag);
  });
  await test.step(`Check the tag is shown`, async () => {
    await viewArticlePage.assertArticleTagIsVisible('newtag');
  });
});

test('Remove a tag from an article with tags', async ({ page }) => {
  const article = generateNewArticleData(2);
  const firstTag = article.tags[0];
  const secondTag = article.tags[1];
  await test.step(`Create the article`, async () => {
    await createNewArticle(page, article);
  });

  article.tags = [firstTag];
  await test.step(`Update the article`, async () => {
    await editArticle(page, article);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Check the tag is shown`, async () => {
    await viewArticlePage.assertArticleTagIsVisible(firstTag);
  });
  await test.step(`Check the tag is not shown`, async () => {
    await viewArticlePage.assertArticleTagIsNotVisible(secondTag);
  });
});

test('Remove all tags from an article', async ({ page }) => {
  const article = generateNewArticleData(2);
  const firstTag = article.tags[0];
  const secondTag = article.tags[1];
  await test.step(`Create the article`, async () => {
    await createNewArticle(page, article);
  });

  article.tags = [];
  await test.step(`Update the article`, async () => {
    await editArticle(page, article);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Check the article title`, async () => {
    await viewArticlePage.assertArticleTitleIsVisible(article.title);
  });
  await test.step(`Check the tag is not shown`, async () => {
    await viewArticlePage.assertArticleTagIsNotVisible(firstTag);
  });
  await test.step(`Check the tag is not shown`, async () => {
    await viewArticlePage.assertArticleTagIsNotVisible(secondTag);
  });
});

test('Edit all article fields at once', async ({ page }) => {
  const article = generateNewArticleData(1);
  const newArticle = generateNewArticleData(1);
  await test.step(`Create the article`, async () => {
    await createNewArticle(page, article);
  });

  await test.step(`Update the article`, async () => {
    await editArticle(page, newArticle);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Check the article title`, async () => {
    await viewArticlePage.assertArticleTitleIsVisible(newArticle.title);
  });
  await test.step(`Check the article text`, async () => {
    await viewArticlePage.assertArticleTextIsVisible(newArticle.text);
  });
  await test.step(`Check the tag is shown`, async () => {
    await viewArticlePage.assertArticleTagIsVisible(newArticle.tags[0]);
  });
  await test.step(`Check the tag is not shown`, async () => {
    await viewArticlePage.assertArticleTagIsNotVisible(article.tags[0]);
  });
});

test('Remove the title from an article', async ({ page }) => {
  const article = generateNewArticleData();
  await test.step(`Create the article`, async () => {
    await createNewArticle(page, article);
  });

  article.title = '';
  await test.step(`Update the article`, async () => {
    await editArticle(page, article);
  });

  await test.step(`Check the error message`, async () => {
    await editArticlePage.assertErrorMessageContainsText(TITLE_CANNOT_BE_EMPTY);
  });
});

test('Remove the description from an article', async ({ page }) => {
  const article = generateNewArticleData();
  await test.step(`Create the article`, async () => {
    await createNewArticle(page, article);
  });

  article.description = '';
  await test.step(`Update the article`, async () => {
    await editArticle(page, article);
  });

  await test.step(`Check the error message`, async () => {
    await editArticlePage.assertErrorMessageContainsText(
      DESCRIPTION_CANNOT_BE_EMPTY,
    );
  });
});

test('Remove the text from an article', async ({ page }) => {
  const article = generateNewArticleData();
  await test.step(`Create the article`, async () => {
    await createNewArticle(page, article);
  });

  article.text = '';
  await test.step(`Update the article`, async () => {
    await editArticle(page, article);
  });

  await test.step(`Check the error message`, async () => {
    await editArticlePage.assertErrorMessageContainsText(TEXT_CANNOT_BE_EMPTY);
  });
});
