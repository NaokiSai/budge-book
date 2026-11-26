import { styled } from '@mui/material/styles';
import { COLORS } from '@src/constants/color';
import type { CategoryGroup } from '@src/type/type';
import { List as StyledList } from '@styledComponents/List';
import React from 'react';
import { BudgeCategoryListItem } from './list/BudgeCategoryListItem';
import { BudgeCategoryListItemSkeleton } from './list/BudgeCategoryListItemSkeleton';

const SKELETON_NUMBER = 6;

const List = styled(StyledList)({
  padding: '0px 16px 16px 16px',
  width: 'calc(100% - 32px)',
  position: 'unset',
});

type BudgeCategoryListProps = {
  categoryGroups: CategoryGroup[];
  isLoading: boolean;
  onClick: (index: number) => void;
};

export const BudgeCategoryList = (props: BudgeCategoryListProps) => {
  const { isLoading, categoryGroups, onClick } = props;

  // ドロワーの開閉状態を管理

  const handleClickCategory = (index: number) => {
    onClick(index);
  };

  return (
    <React.Fragment>
      {!isLoading ? (
        categoryGroups.length > 0 && (
          <List>
            {categoryGroups?.map((data, index) => {
              return (
                <BudgeCategoryListItem
                  data={data.chartData}
                  key={index}
                  color={COLORS[index]}
                  index={index}
                  onClick={handleClickCategory}
                />
              );
            })}
          </List>
        )
      ) : (
        <List sx={{ px: 2, width: 'calc(100% - 32px)' }}>
          {[...Array(SKELETON_NUMBER)].map((_, index) => (
            <BudgeCategoryListItemSkeleton key={index} />
          ))}
        </List>
      )}
    </React.Fragment>
  );
};
