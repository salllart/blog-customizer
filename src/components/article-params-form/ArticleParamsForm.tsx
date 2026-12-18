import { clsx } from 'clsx';
import { useState, useEffect, useRef } from 'react';
import {
  fontFamilyOptions,
  fontSizeOptions,
  fontColors,
  backgroundColors,
  contentWidthArr,
  defaultArticleState,
} from 'src/constants/articleProps';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

import type { OptionType, ArticleStateType } from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
  setArticleState: (state: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
  setArticleState,
}: ArticleParamsFormProps): React.JSX.Element => {
  const [formIsOpen, setFormIsOpen] = useState<boolean>(false);
  const [paramsForm, setParamsForm] = useState<ArticleStateType>(defaultArticleState);

  const menuRef = useRef<HTMLDivElement>(null);

  const handleArrowButtonClick = (): void => setFormIsOpen((prev) => !prev);

  useEffect(() => {
    if (!formIsOpen) return;

    const handleOutsideClick = (event: MouseEvent): void => {
      const { target } = event;
      if (target instanceof Node && !menuRef.current?.contains(target)) {
        console.log(menuRef.current, menuRef.current?.contains(target));
        formIsOpen && setFormIsOpen(false);
      }
    };

    window.addEventListener('mousedown', handleOutsideClick);

    return (): void => window.removeEventListener('mousedown', handleOutsideClick);
  }, [formIsOpen]);

  const createHandlerChangeParam =
    (param: keyof ArticleStateType) =>
    (selected: OptionType): void => {
      setParamsForm((prevParamsForm): ArticleStateType => {
        return { ...prevParamsForm, [param]: selected };
      });
    };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setArticleState(paramsForm);
  };

  const handleReset = (): void => {
    setParamsForm(defaultArticleState);
    setArticleState(defaultArticleState);
  };

  return (
    <div ref={menuRef}>
      <ArrowButton isOpen={formIsOpen} onClick={handleArrowButtonClick} />
      <aside className={clsx(styles.container, { [styles.container_open]: formIsOpen })}>
        <form className={styles.form} onSubmit={handleSubmit} onReset={handleReset}>
          <Text as="h2" size={31} weight={800} uppercase>
            Задайте параметры
          </Text>

          <Select
            options={fontFamilyOptions}
            selected={paramsForm.fontFamilyOption}
            title="Шрифт"
            onChange={createHandlerChangeParam('fontFamilyOption')}
          />

          <RadioGroup
            name="font-size"
            options={fontSizeOptions}
            selected={paramsForm.fontSizeOption}
            title="Размер шрифта"
            onChange={createHandlerChangeParam('fontSizeOption')}
          />

          <Select
            options={fontColors}
            selected={paramsForm.fontColor}
            title="Цвет шрифта"
            onChange={createHandlerChangeParam('fontColor')}
          />

          <Separator />

          <Select
            options={backgroundColors}
            selected={paramsForm.backgroundColor}
            title="Цвет фона"
            onChange={createHandlerChangeParam('backgroundColor')}
          />

          <Select
            options={contentWidthArr}
            selected={paramsForm.contentWidth}
            title="Ширина контента"
            onChange={createHandlerChangeParam('contentWidth')}
          />

          <div className={styles.bottomContainer}>
            <Button title="Сбросить" htmlType="reset" type="clear" />
            <Button title="Применить" htmlType="submit" type="apply" />
          </div>
        </form>
      </aside>
    </div>
  );
};
