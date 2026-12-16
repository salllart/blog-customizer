import { clsx } from 'clsx';
import { useState, useEffect } from 'react';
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
  setter: (state: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
  setter,
}: ArticleParamsFormProps): React.JSX.Element => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [paramsForm, setParamsForm] = useState<ArticleStateType>(defaultArticleState);

  const close = (): void => setIsOpen(false);

  useEffect(() => {
    if (isOpen) {
      window.addEventListener('click', close);
    } else {
      window.removeEventListener('click', close);
    }
    return (): void => window.removeEventListener('click', close);
  }, [isOpen]);

  const paramHandler =
    (param: keyof ArticleStateType) =>
    (selected: OptionType): void => {
      setParamsForm((prevParamsForm): ArticleStateType => {
        return { ...prevParamsForm, [param]: selected };
      });
    };

  const onApply = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setter(paramsForm);
  };

  const onClear = (): void => {
    setParamsForm(defaultArticleState);
    setter(defaultArticleState);
  };

  return (
    <>
      <ArrowButton
        isOpen={isOpen}
        onClick={(e: React.MouseEvent) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
      />
      <aside
        className={clsx(styles.container, { [styles.container_open]: isOpen })}
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
      >
        <form className={styles.form} onSubmit={onApply} onReset={onClear}>
          <Text as="h1" size={45} weight={800} uppercase>
            Задайте параметры
          </Text>

          <Select
            options={fontFamilyOptions}
            selected={paramsForm.fontFamilyOption}
            title="Шрифт"
            onChange={paramHandler('fontFamilyOption')}
          />

          <RadioGroup
            name="font-size"
            options={fontSizeOptions}
            selected={paramsForm.fontSizeOption}
            title="Размер шрифта"
            onChange={paramHandler('fontSizeOption')}
          />

          <Select
            options={fontColors}
            selected={paramsForm.fontColor}
            title="Цвет шрифта"
            onChange={paramHandler('fontColor')}
          />

          <Separator />

          <Select
            options={backgroundColors}
            selected={paramsForm.backgroundColor}
            title="Цвет фона"
            onChange={paramHandler('backgroundColor')}
          />

          <Select
            options={contentWidthArr}
            selected={paramsForm.contentWidth}
            title="Ширина контента"
            onChange={paramHandler('contentWidth')}
          />

          <div className={styles.bottomContainer}>
            <Button title="Сбросить" htmlType="reset" type="clear" />
            <Button title="Применить" htmlType="submit" type="apply" />
          </div>
        </form>
      </aside>
    </>
  );
};
