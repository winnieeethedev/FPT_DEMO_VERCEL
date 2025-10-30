import { Field } from '@sitecore-jss/sitecore-jss-nextjs';

type TJsonVal = {
  jsonValue:
    | Field<string>
    | LinkField
    | {
        value: any;
      };
};

type TVal = {
  value: any
};

type TJsonValBase = {
  Title: TJsonVal;
  Link?: TJsonVal;
  Value?: TJsonVal;
  FieldName?: TJsonVal;
  Icon?: TJsonVal;
  FieldType?: Field<{ name: any }>;
  Placeholder?: TJsonVal;
  Required?: TJsonVal;
  Source?: TJsonVal;
  Validations?: {
    results: {
      Message: TJsonVal;
      Rule: TJsonVal;
    }[];
  };
  ArticleTitle?: TVal;
  ArticleTag?: TJsonVal;
  ArticleThumbnail?: TJsonVal,
  ArticleLink?: TJsonVal,
  Lv3Navigations?: {
    targetItems: {
      Title: TJsonVal;
      Link: TJsonVal;
      ArticleTitle?: TVal;
      ArticleThumbnail?: TJsonVal,
      ArticleLink?: TJsonVal,
      ArticleTag?: TJsonVal,
    }[];
  }
} & TJsonChildren;

type TJsonChildren = {
  children?: {
    results: ({
      Source?: Field<TJsonChildren>;
    } & (TJsonValBase & TJsonChildren))[];
  };
};