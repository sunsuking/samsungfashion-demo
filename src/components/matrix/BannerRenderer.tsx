import React from 'react';
import { BannerVariant, BannerConfig } from '@/types';
import DiscountEmphasis from '@/templates/sns/DiscountEmphasis.satori';
import PriceEmphasis from '@/templates/sns/PriceEmphasis.satori';
import TextEmphasis from '@/templates/sns/TextEmphasis.satori';
import ProductEmphasis from '@/templates/sns/ProductEmphasis.satori';

interface Props {
  variant: BannerVariant;
  config: BannerConfig;
}

const BannerRenderer: React.FC<Props> = ({ variant, config }) => {
  const variantIndex = variant.variantIndex - 1;

  switch (variant.subType) {
    case 'A1':
      return <DiscountEmphasis config={config} variantIndex={variantIndex} />;
    case 'A2':
      return <PriceEmphasis config={config} variantIndex={variantIndex} />;
    case 'A3':
      return <TextEmphasis config={config} variantIndex={variantIndex} />;
    case 'A4':
      return <ProductEmphasis config={config} variantIndex={variantIndex} />;
    default:
      return <div>Unknown template: {variant.subType}</div>;
  }
};

export default BannerRenderer;
