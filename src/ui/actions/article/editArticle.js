import { test } from '@playwright/test';
import { EditArticlePage } from '../../pages/article/EditArticlePage';
import { ViewArticlePage } from '../../pages/article/ViewArticlePage';

export async function editArticle(page, article) {
  await test.step(`Edit the article`, async () => {
    const viewArticlePage = new ViewArticlePage(page);
    const editArticlePage = new EditArticlePage(page);

    await viewArticlePage.clickEditArticleButton();

    await editArticlePage.fillTitleField(article.title);
    await editArticlePage.fillDescriptionField(article.description);
    await editArticlePage.fillTextField(article.text);
    await editArticlePage.deleteAllTags();

    for (const tag of article.tags) {
      await editArticlePage.fillTagField(tag);
    }

    await editArticlePage.clickUpdateArticleButton();
  });
}
