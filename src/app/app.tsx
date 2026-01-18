import { useEffect } from 'react';
import clsx from 'clsx';

import { Article } from '../components/article';
import { ArticleParamsForm } from '../components/article-params-form/ArticleParamsForm';
import {
	ArticleStateType,
	defaultArticleState,
} from '../constants/articleProps';

import styles from '../styles/index.module.scss';

export const App = () => {
	const handleSettingsChange = (settings: ArticleStateType) => {
		const root = document.documentElement;

		root.style.setProperty('--font-family', settings.fontFamilyOption.value);
		root.style.setProperty('--font-size', settings.fontSizeOption.value);
		root.style.setProperty('--font-color', settings.fontColor.value);
		root.style.setProperty('--container-width', settings.contentWidth.value);
		root.style.setProperty('--bg-color', settings.backgroundColor.value);
	};

	useEffect(() => {
		handleSettingsChange(defaultArticleState);
	}, []);

	return (
		<main className={clsx(styles.main)}>
			<ArticleParamsForm onSettingsChange={handleSettingsChange} />
			<Article />
		</main>
	);
};
