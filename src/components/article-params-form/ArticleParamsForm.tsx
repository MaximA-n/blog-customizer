import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Text } from 'src/ui/text';
import { Select } from 'src/ui/select';

import styles from './ArticleParamsForm.module.scss';
import { useState, useRef } from 'react';
import clsx from 'clsx';
import {
	fontFamilyOptions,
	fontSizeOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	ArticleStateType,
} from 'src/constants/articleProps';
import { Separator } from 'src/ui/separator';
import { useOutsideClickClose } from 'src/ui/select/hooks/useOutsideClickClose';

type ArticleSettingsProps = {
	onSettingsChange: (settings: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
	onSettingsChange,
}: ArticleSettingsProps) => {
	const [isOpen, setIsOpen] = useState(false);
	const [settings, setSettings] =
		useState<ArticleStateType>(defaultArticleState);

	const handleToggle = () => setIsOpen((prev) => !prev);
	const handleClose = () => setIsOpen(false);

	const handleChange = <T extends keyof ArticleStateType>(
		key: T,
		option: ArticleStateType[T]
	) => {
		setSettings((prev) => ({ ...prev, [key]: option }));
	};

	const handleFamily = (option: (typeof fontFamilyOptions)[0]) =>
		handleChange('fontFamilyOption', option);
	const handleSize = (option: (typeof fontSizeOptions)[0]) =>
		handleChange('fontSizeOption', option);
	const handleColor = (option: (typeof fontColors)[0]) =>
		handleChange('fontColor', option);
	const handleBgColor = (option: (typeof backgroundColors)[0]) =>
		handleChange('backgroundColor', option);
	const handleWidth = (option: (typeof contentWidthArr)[0]) =>
		handleChange('contentWidth', option);

	const handleApply = (e: React.FormEvent) => {
		e.preventDefault();
		onSettingsChange(settings);
		handleClose();
	};

	const handleReset = () => {
		setSettings(defaultArticleState);
		onSettingsChange(defaultArticleState);
	};

	const sidebarRef = useRef<HTMLDivElement>(null);

	useOutsideClickClose({
		isOpen,
		rootRef: sidebarRef,
		onChange: setIsOpen,
		onClose: handleClose,
	});

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={handleToggle} />
			<aside
				className={clsx(styles.container, isOpen && styles.container_open)}>
				<div ref={sidebarRef}>
					<form className={styles.form} onSubmit={handleApply}>
						<div>
							<Text as='h2' size={31} weight={800} uppercase>
								задайте параметры
							</Text>
						</div>

						<div>
							<Select
								selected={settings.fontFamilyOption}
								options={fontFamilyOptions}
								onChange={handleFamily}
								title='шрифт'
							/>
						</div>

						<div>
							<Select
								selected={settings.fontSizeOption}
								options={fontSizeOptions}
								onChange={handleSize}
								title='размер шрифта'
							/>
						</div>

						<div>
							<Select
								selected={settings.fontColor}
								options={fontColors}
								onChange={handleColor}
								title='цвет шрифта'
							/>
						</div>

						<Separator />

						<div>
							<Select
								selected={settings.backgroundColor}
								options={backgroundColors}
								onChange={handleBgColor}
								title='цвет фона'
							/>
						</div>

						<div>
							<Select
								selected={settings.contentWidth}
								options={contentWidthArr}
								onChange={handleWidth}
								title='ширина контента'
							/>
						</div>

						<div className={styles.bottomContainer}>
							<Button
								title='Сбросить'
								htmlType='button'
								type='clear'
								onClick={handleReset}
							/>
							<Button title='Применить' htmlType='submit' type='apply' />
						</div>
					</form>
				</div>
			</aside>
		</>
	);
};
