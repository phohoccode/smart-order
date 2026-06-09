import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PromotionModel = runtime.Types.Result.DefaultSelection<Prisma.$PromotionPayload>;
export type AggregatePromotion = {
    _count: PromotionCountAggregateOutputType | null;
    _avg: PromotionAvgAggregateOutputType | null;
    _sum: PromotionSumAggregateOutputType | null;
    _min: PromotionMinAggregateOutputType | null;
    _max: PromotionMaxAggregateOutputType | null;
};
export type PromotionAvgAggregateOutputType = {
    discountValue: runtime.Decimal | null;
    minOrderValue: runtime.Decimal | null;
    usageLimit: number | null;
    usedCount: number | null;
};
export type PromotionSumAggregateOutputType = {
    discountValue: runtime.Decimal | null;
    minOrderValue: runtime.Decimal | null;
    usageLimit: number | null;
    usedCount: number | null;
};
export type PromotionMinAggregateOutputType = {
    id: string | null;
    code: string | null;
    name: string | null;
    description: string | null;
    discountType: $Enums.DiscountType | null;
    discountValue: runtime.Decimal | null;
    minOrderValue: runtime.Decimal | null;
    usageLimit: number | null;
    usedCount: number | null;
    startDate: Date | null;
    endDate: Date | null;
    isActive: boolean | null;
    vipOnly: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type PromotionMaxAggregateOutputType = {
    id: string | null;
    code: string | null;
    name: string | null;
    description: string | null;
    discountType: $Enums.DiscountType | null;
    discountValue: runtime.Decimal | null;
    minOrderValue: runtime.Decimal | null;
    usageLimit: number | null;
    usedCount: number | null;
    startDate: Date | null;
    endDate: Date | null;
    isActive: boolean | null;
    vipOnly: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type PromotionCountAggregateOutputType = {
    id: number;
    code: number;
    name: number;
    description: number;
    discountType: number;
    discountValue: number;
    minOrderValue: number;
    usageLimit: number;
    usedCount: number;
    startDate: number;
    endDate: number;
    isActive: number;
    vipOnly: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type PromotionAvgAggregateInputType = {
    discountValue?: true;
    minOrderValue?: true;
    usageLimit?: true;
    usedCount?: true;
};
export type PromotionSumAggregateInputType = {
    discountValue?: true;
    minOrderValue?: true;
    usageLimit?: true;
    usedCount?: true;
};
export type PromotionMinAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    description?: true;
    discountType?: true;
    discountValue?: true;
    minOrderValue?: true;
    usageLimit?: true;
    usedCount?: true;
    startDate?: true;
    endDate?: true;
    isActive?: true;
    vipOnly?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type PromotionMaxAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    description?: true;
    discountType?: true;
    discountValue?: true;
    minOrderValue?: true;
    usageLimit?: true;
    usedCount?: true;
    startDate?: true;
    endDate?: true;
    isActive?: true;
    vipOnly?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type PromotionCountAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    description?: true;
    discountType?: true;
    discountValue?: true;
    minOrderValue?: true;
    usageLimit?: true;
    usedCount?: true;
    startDate?: true;
    endDate?: true;
    isActive?: true;
    vipOnly?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type PromotionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PromotionWhereInput;
    orderBy?: Prisma.PromotionOrderByWithRelationInput | Prisma.PromotionOrderByWithRelationInput[];
    cursor?: Prisma.PromotionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PromotionCountAggregateInputType;
    _avg?: PromotionAvgAggregateInputType;
    _sum?: PromotionSumAggregateInputType;
    _min?: PromotionMinAggregateInputType;
    _max?: PromotionMaxAggregateInputType;
};
export type GetPromotionAggregateType<T extends PromotionAggregateArgs> = {
    [P in keyof T & keyof AggregatePromotion]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePromotion[P]> : Prisma.GetScalarType<T[P], AggregatePromotion[P]>;
};
export type PromotionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PromotionWhereInput;
    orderBy?: Prisma.PromotionOrderByWithAggregationInput | Prisma.PromotionOrderByWithAggregationInput[];
    by: Prisma.PromotionScalarFieldEnum[] | Prisma.PromotionScalarFieldEnum;
    having?: Prisma.PromotionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PromotionCountAggregateInputType | true;
    _avg?: PromotionAvgAggregateInputType;
    _sum?: PromotionSumAggregateInputType;
    _min?: PromotionMinAggregateInputType;
    _max?: PromotionMaxAggregateInputType;
};
export type PromotionGroupByOutputType = {
    id: string;
    code: string;
    name: string;
    description: string | null;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal;
    minOrderValue: runtime.Decimal | null;
    usageLimit: number | null;
    usedCount: number;
    startDate: Date;
    endDate: Date;
    isActive: boolean;
    vipOnly: boolean;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: PromotionCountAggregateOutputType | null;
    _avg: PromotionAvgAggregateOutputType | null;
    _sum: PromotionSumAggregateOutputType | null;
    _min: PromotionMinAggregateOutputType | null;
    _max: PromotionMaxAggregateOutputType | null;
};
export type GetPromotionGroupByPayload<T extends PromotionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PromotionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PromotionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PromotionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PromotionGroupByOutputType[P]>;
}>>;
export type PromotionWhereInput = {
    AND?: Prisma.PromotionWhereInput | Prisma.PromotionWhereInput[];
    OR?: Prisma.PromotionWhereInput[];
    NOT?: Prisma.PromotionWhereInput | Prisma.PromotionWhereInput[];
    id?: Prisma.StringFilter<"Promotion"> | string;
    code?: Prisma.StringFilter<"Promotion"> | string;
    name?: Prisma.StringFilter<"Promotion"> | string;
    description?: Prisma.StringNullableFilter<"Promotion"> | string | null;
    discountType?: Prisma.EnumDiscountTypeFilter<"Promotion"> | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFilter<"Promotion"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    minOrderValue?: Prisma.DecimalNullableFilter<"Promotion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    usageLimit?: Prisma.IntNullableFilter<"Promotion"> | number | null;
    usedCount?: Prisma.IntFilter<"Promotion"> | number;
    startDate?: Prisma.DateTimeFilter<"Promotion"> | Date | string;
    endDate?: Prisma.DateTimeFilter<"Promotion"> | Date | string;
    isActive?: Prisma.BoolFilter<"Promotion"> | boolean;
    vipOnly?: Prisma.BoolFilter<"Promotion"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Promotion"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Promotion"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Promotion"> | Date | string | null;
    usages?: Prisma.PromotionUsageListRelationFilter;
};
export type PromotionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    discountType?: Prisma.SortOrder;
    discountValue?: Prisma.SortOrder;
    minOrderValue?: Prisma.SortOrderInput | Prisma.SortOrder;
    usageLimit?: Prisma.SortOrderInput | Prisma.SortOrder;
    usedCount?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    vipOnly?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    usages?: Prisma.PromotionUsageOrderByRelationAggregateInput;
    _relevance?: Prisma.PromotionOrderByRelevanceInput;
};
export type PromotionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    code?: string;
    AND?: Prisma.PromotionWhereInput | Prisma.PromotionWhereInput[];
    OR?: Prisma.PromotionWhereInput[];
    NOT?: Prisma.PromotionWhereInput | Prisma.PromotionWhereInput[];
    name?: Prisma.StringFilter<"Promotion"> | string;
    description?: Prisma.StringNullableFilter<"Promotion"> | string | null;
    discountType?: Prisma.EnumDiscountTypeFilter<"Promotion"> | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFilter<"Promotion"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    minOrderValue?: Prisma.DecimalNullableFilter<"Promotion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    usageLimit?: Prisma.IntNullableFilter<"Promotion"> | number | null;
    usedCount?: Prisma.IntFilter<"Promotion"> | number;
    startDate?: Prisma.DateTimeFilter<"Promotion"> | Date | string;
    endDate?: Prisma.DateTimeFilter<"Promotion"> | Date | string;
    isActive?: Prisma.BoolFilter<"Promotion"> | boolean;
    vipOnly?: Prisma.BoolFilter<"Promotion"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Promotion"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Promotion"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"Promotion"> | Date | string | null;
    usages?: Prisma.PromotionUsageListRelationFilter;
}, "id" | "code">;
export type PromotionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    discountType?: Prisma.SortOrder;
    discountValue?: Prisma.SortOrder;
    minOrderValue?: Prisma.SortOrderInput | Prisma.SortOrder;
    usageLimit?: Prisma.SortOrderInput | Prisma.SortOrder;
    usedCount?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    vipOnly?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.PromotionCountOrderByAggregateInput;
    _avg?: Prisma.PromotionAvgOrderByAggregateInput;
    _max?: Prisma.PromotionMaxOrderByAggregateInput;
    _min?: Prisma.PromotionMinOrderByAggregateInput;
    _sum?: Prisma.PromotionSumOrderByAggregateInput;
};
export type PromotionScalarWhereWithAggregatesInput = {
    AND?: Prisma.PromotionScalarWhereWithAggregatesInput | Prisma.PromotionScalarWhereWithAggregatesInput[];
    OR?: Prisma.PromotionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PromotionScalarWhereWithAggregatesInput | Prisma.PromotionScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Promotion"> | string;
    code?: Prisma.StringWithAggregatesFilter<"Promotion"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Promotion"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Promotion"> | string | null;
    discountType?: Prisma.EnumDiscountTypeWithAggregatesFilter<"Promotion"> | $Enums.DiscountType;
    discountValue?: Prisma.DecimalWithAggregatesFilter<"Promotion"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    minOrderValue?: Prisma.DecimalNullableWithAggregatesFilter<"Promotion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    usageLimit?: Prisma.IntNullableWithAggregatesFilter<"Promotion"> | number | null;
    usedCount?: Prisma.IntWithAggregatesFilter<"Promotion"> | number;
    startDate?: Prisma.DateTimeWithAggregatesFilter<"Promotion"> | Date | string;
    endDate?: Prisma.DateTimeWithAggregatesFilter<"Promotion"> | Date | string;
    isActive?: Prisma.BoolWithAggregatesFilter<"Promotion"> | boolean;
    vipOnly?: Prisma.BoolWithAggregatesFilter<"Promotion"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Promotion"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Promotion"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Promotion"> | Date | string | null;
};
export type PromotionCreateInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    minOrderValue?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    usageLimit?: number | null;
    usedCount?: number;
    startDate: Date | string;
    endDate: Date | string;
    isActive?: boolean;
    vipOnly?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    usages?: Prisma.PromotionUsageCreateNestedManyWithoutPromotionInput;
};
export type PromotionUncheckedCreateInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    minOrderValue?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    usageLimit?: number | null;
    usedCount?: number;
    startDate: Date | string;
    endDate: Date | string;
    isActive?: boolean;
    vipOnly?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    usages?: Prisma.PromotionUsageUncheckedCreateNestedManyWithoutPromotionInput;
};
export type PromotionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    minOrderValue?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    usageLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    usedCount?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    vipOnly?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    usages?: Prisma.PromotionUsageUpdateManyWithoutPromotionNestedInput;
};
export type PromotionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    minOrderValue?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    usageLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    usedCount?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    vipOnly?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    usages?: Prisma.PromotionUsageUncheckedUpdateManyWithoutPromotionNestedInput;
};
export type PromotionCreateManyInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    minOrderValue?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    usageLimit?: number | null;
    usedCount?: number;
    startDate: Date | string;
    endDate: Date | string;
    isActive?: boolean;
    vipOnly?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PromotionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    minOrderValue?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    usageLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    usedCount?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    vipOnly?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PromotionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    minOrderValue?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    usageLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    usedCount?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    vipOnly?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PromotionOrderByRelevanceInput = {
    fields: Prisma.PromotionOrderByRelevanceFieldEnum | Prisma.PromotionOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type PromotionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    discountType?: Prisma.SortOrder;
    discountValue?: Prisma.SortOrder;
    minOrderValue?: Prisma.SortOrder;
    usageLimit?: Prisma.SortOrder;
    usedCount?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    vipOnly?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PromotionAvgOrderByAggregateInput = {
    discountValue?: Prisma.SortOrder;
    minOrderValue?: Prisma.SortOrder;
    usageLimit?: Prisma.SortOrder;
    usedCount?: Prisma.SortOrder;
};
export type PromotionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    discountType?: Prisma.SortOrder;
    discountValue?: Prisma.SortOrder;
    minOrderValue?: Prisma.SortOrder;
    usageLimit?: Prisma.SortOrder;
    usedCount?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    vipOnly?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PromotionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    discountType?: Prisma.SortOrder;
    discountValue?: Prisma.SortOrder;
    minOrderValue?: Prisma.SortOrder;
    usageLimit?: Prisma.SortOrder;
    usedCount?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    vipOnly?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type PromotionSumOrderByAggregateInput = {
    discountValue?: Prisma.SortOrder;
    minOrderValue?: Prisma.SortOrder;
    usageLimit?: Prisma.SortOrder;
    usedCount?: Prisma.SortOrder;
};
export type PromotionScalarRelationFilter = {
    is?: Prisma.PromotionWhereInput;
    isNot?: Prisma.PromotionWhereInput;
};
export type EnumDiscountTypeFieldUpdateOperationsInput = {
    set?: $Enums.DiscountType;
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type PromotionCreateNestedOneWithoutUsagesInput = {
    create?: Prisma.XOR<Prisma.PromotionCreateWithoutUsagesInput, Prisma.PromotionUncheckedCreateWithoutUsagesInput>;
    connectOrCreate?: Prisma.PromotionCreateOrConnectWithoutUsagesInput;
    connect?: Prisma.PromotionWhereUniqueInput;
};
export type PromotionUpdateOneRequiredWithoutUsagesNestedInput = {
    create?: Prisma.XOR<Prisma.PromotionCreateWithoutUsagesInput, Prisma.PromotionUncheckedCreateWithoutUsagesInput>;
    connectOrCreate?: Prisma.PromotionCreateOrConnectWithoutUsagesInput;
    upsert?: Prisma.PromotionUpsertWithoutUsagesInput;
    connect?: Prisma.PromotionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PromotionUpdateToOneWithWhereWithoutUsagesInput, Prisma.PromotionUpdateWithoutUsagesInput>, Prisma.PromotionUncheckedUpdateWithoutUsagesInput>;
};
export type PromotionCreateWithoutUsagesInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    minOrderValue?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    usageLimit?: number | null;
    usedCount?: number;
    startDate: Date | string;
    endDate: Date | string;
    isActive?: boolean;
    vipOnly?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PromotionUncheckedCreateWithoutUsagesInput = {
    id?: string;
    code: string;
    name: string;
    description?: string | null;
    discountType: $Enums.DiscountType;
    discountValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    minOrderValue?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    usageLimit?: number | null;
    usedCount?: number;
    startDate: Date | string;
    endDate: Date | string;
    isActive?: boolean;
    vipOnly?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type PromotionCreateOrConnectWithoutUsagesInput = {
    where: Prisma.PromotionWhereUniqueInput;
    create: Prisma.XOR<Prisma.PromotionCreateWithoutUsagesInput, Prisma.PromotionUncheckedCreateWithoutUsagesInput>;
};
export type PromotionUpsertWithoutUsagesInput = {
    update: Prisma.XOR<Prisma.PromotionUpdateWithoutUsagesInput, Prisma.PromotionUncheckedUpdateWithoutUsagesInput>;
    create: Prisma.XOR<Prisma.PromotionCreateWithoutUsagesInput, Prisma.PromotionUncheckedCreateWithoutUsagesInput>;
    where?: Prisma.PromotionWhereInput;
};
export type PromotionUpdateToOneWithWhereWithoutUsagesInput = {
    where?: Prisma.PromotionWhereInput;
    data: Prisma.XOR<Prisma.PromotionUpdateWithoutUsagesInput, Prisma.PromotionUncheckedUpdateWithoutUsagesInput>;
};
export type PromotionUpdateWithoutUsagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    minOrderValue?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    usageLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    usedCount?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    vipOnly?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PromotionUncheckedUpdateWithoutUsagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountType?: Prisma.EnumDiscountTypeFieldUpdateOperationsInput | $Enums.DiscountType;
    discountValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    minOrderValue?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    usageLimit?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    usedCount?: Prisma.IntFieldUpdateOperationsInput | number;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    vipOnly?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PromotionCountOutputType = {
    usages: number;
};
export type PromotionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    usages?: boolean | PromotionCountOutputTypeCountUsagesArgs;
};
export type PromotionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionCountOutputTypeSelect<ExtArgs> | null;
};
export type PromotionCountOutputTypeCountUsagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PromotionUsageWhereInput;
};
export type PromotionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
    description?: boolean;
    discountType?: boolean;
    discountValue?: boolean;
    minOrderValue?: boolean;
    usageLimit?: boolean;
    usedCount?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    isActive?: boolean;
    vipOnly?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    usages?: boolean | Prisma.Promotion$usagesArgs<ExtArgs>;
    _count?: boolean | Prisma.PromotionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["promotion"]>;
export type PromotionSelectScalar = {
    id?: boolean;
    code?: boolean;
    name?: boolean;
    description?: boolean;
    discountType?: boolean;
    discountValue?: boolean;
    minOrderValue?: boolean;
    usageLimit?: boolean;
    usedCount?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    isActive?: boolean;
    vipOnly?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type PromotionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "code" | "name" | "description" | "discountType" | "discountValue" | "minOrderValue" | "usageLimit" | "usedCount" | "startDate" | "endDate" | "isActive" | "vipOnly" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["promotion"]>;
export type PromotionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    usages?: boolean | Prisma.Promotion$usagesArgs<ExtArgs>;
    _count?: boolean | Prisma.PromotionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $PromotionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Promotion";
    objects: {
        usages: Prisma.$PromotionUsagePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        code: string;
        name: string;
        description: string | null;
        discountType: $Enums.DiscountType;
        discountValue: runtime.Decimal;
        minOrderValue: runtime.Decimal | null;
        usageLimit: number | null;
        usedCount: number;
        startDate: Date;
        endDate: Date;
        isActive: boolean;
        vipOnly: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["promotion"]>;
    composites: {};
};
export type PromotionGetPayload<S extends boolean | null | undefined | PromotionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PromotionPayload, S>;
export type PromotionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PromotionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PromotionCountAggregateInputType | true;
};
export interface PromotionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Promotion'];
        meta: {
            name: 'Promotion';
        };
    };
    findUnique<T extends PromotionFindUniqueArgs>(args: Prisma.SelectSubset<T, PromotionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PromotionClient<runtime.Types.Result.GetResult<Prisma.$PromotionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PromotionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PromotionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PromotionClient<runtime.Types.Result.GetResult<Prisma.$PromotionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PromotionFindFirstArgs>(args?: Prisma.SelectSubset<T, PromotionFindFirstArgs<ExtArgs>>): Prisma.Prisma__PromotionClient<runtime.Types.Result.GetResult<Prisma.$PromotionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PromotionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PromotionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PromotionClient<runtime.Types.Result.GetResult<Prisma.$PromotionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PromotionFindManyArgs>(args?: Prisma.SelectSubset<T, PromotionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PromotionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PromotionCreateArgs>(args: Prisma.SelectSubset<T, PromotionCreateArgs<ExtArgs>>): Prisma.Prisma__PromotionClient<runtime.Types.Result.GetResult<Prisma.$PromotionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PromotionCreateManyArgs>(args?: Prisma.SelectSubset<T, PromotionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends PromotionDeleteArgs>(args: Prisma.SelectSubset<T, PromotionDeleteArgs<ExtArgs>>): Prisma.Prisma__PromotionClient<runtime.Types.Result.GetResult<Prisma.$PromotionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PromotionUpdateArgs>(args: Prisma.SelectSubset<T, PromotionUpdateArgs<ExtArgs>>): Prisma.Prisma__PromotionClient<runtime.Types.Result.GetResult<Prisma.$PromotionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PromotionDeleteManyArgs>(args?: Prisma.SelectSubset<T, PromotionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PromotionUpdateManyArgs>(args: Prisma.SelectSubset<T, PromotionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends PromotionUpsertArgs>(args: Prisma.SelectSubset<T, PromotionUpsertArgs<ExtArgs>>): Prisma.Prisma__PromotionClient<runtime.Types.Result.GetResult<Prisma.$PromotionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PromotionCountArgs>(args?: Prisma.Subset<T, PromotionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PromotionCountAggregateOutputType> : number>;
    aggregate<T extends PromotionAggregateArgs>(args: Prisma.Subset<T, PromotionAggregateArgs>): Prisma.PrismaPromise<GetPromotionAggregateType<T>>;
    groupBy<T extends PromotionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PromotionGroupByArgs['orderBy'];
    } : {
        orderBy?: PromotionGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PromotionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPromotionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PromotionFieldRefs;
}
export interface Prisma__PromotionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    usages<T extends Prisma.Promotion$usagesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Promotion$usagesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PromotionUsagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PromotionFieldRefs {
    readonly id: Prisma.FieldRef<"Promotion", 'String'>;
    readonly code: Prisma.FieldRef<"Promotion", 'String'>;
    readonly name: Prisma.FieldRef<"Promotion", 'String'>;
    readonly description: Prisma.FieldRef<"Promotion", 'String'>;
    readonly discountType: Prisma.FieldRef<"Promotion", 'DiscountType'>;
    readonly discountValue: Prisma.FieldRef<"Promotion", 'Decimal'>;
    readonly minOrderValue: Prisma.FieldRef<"Promotion", 'Decimal'>;
    readonly usageLimit: Prisma.FieldRef<"Promotion", 'Int'>;
    readonly usedCount: Prisma.FieldRef<"Promotion", 'Int'>;
    readonly startDate: Prisma.FieldRef<"Promotion", 'DateTime'>;
    readonly endDate: Prisma.FieldRef<"Promotion", 'DateTime'>;
    readonly isActive: Prisma.FieldRef<"Promotion", 'Boolean'>;
    readonly vipOnly: Prisma.FieldRef<"Promotion", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"Promotion", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Promotion", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"Promotion", 'DateTime'>;
}
export type PromotionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionSelect<ExtArgs> | null;
    omit?: Prisma.PromotionOmit<ExtArgs> | null;
    include?: Prisma.PromotionInclude<ExtArgs> | null;
    where: Prisma.PromotionWhereUniqueInput;
};
export type PromotionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionSelect<ExtArgs> | null;
    omit?: Prisma.PromotionOmit<ExtArgs> | null;
    include?: Prisma.PromotionInclude<ExtArgs> | null;
    where: Prisma.PromotionWhereUniqueInput;
};
export type PromotionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionSelect<ExtArgs> | null;
    omit?: Prisma.PromotionOmit<ExtArgs> | null;
    include?: Prisma.PromotionInclude<ExtArgs> | null;
    where?: Prisma.PromotionWhereInput;
    orderBy?: Prisma.PromotionOrderByWithRelationInput | Prisma.PromotionOrderByWithRelationInput[];
    cursor?: Prisma.PromotionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PromotionScalarFieldEnum | Prisma.PromotionScalarFieldEnum[];
};
export type PromotionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionSelect<ExtArgs> | null;
    omit?: Prisma.PromotionOmit<ExtArgs> | null;
    include?: Prisma.PromotionInclude<ExtArgs> | null;
    where?: Prisma.PromotionWhereInput;
    orderBy?: Prisma.PromotionOrderByWithRelationInput | Prisma.PromotionOrderByWithRelationInput[];
    cursor?: Prisma.PromotionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PromotionScalarFieldEnum | Prisma.PromotionScalarFieldEnum[];
};
export type PromotionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionSelect<ExtArgs> | null;
    omit?: Prisma.PromotionOmit<ExtArgs> | null;
    include?: Prisma.PromotionInclude<ExtArgs> | null;
    where?: Prisma.PromotionWhereInput;
    orderBy?: Prisma.PromotionOrderByWithRelationInput | Prisma.PromotionOrderByWithRelationInput[];
    cursor?: Prisma.PromotionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PromotionScalarFieldEnum | Prisma.PromotionScalarFieldEnum[];
};
export type PromotionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionSelect<ExtArgs> | null;
    omit?: Prisma.PromotionOmit<ExtArgs> | null;
    include?: Prisma.PromotionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PromotionCreateInput, Prisma.PromotionUncheckedCreateInput>;
};
export type PromotionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PromotionCreateManyInput | Prisma.PromotionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PromotionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionSelect<ExtArgs> | null;
    omit?: Prisma.PromotionOmit<ExtArgs> | null;
    include?: Prisma.PromotionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PromotionUpdateInput, Prisma.PromotionUncheckedUpdateInput>;
    where: Prisma.PromotionWhereUniqueInput;
};
export type PromotionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PromotionUpdateManyMutationInput, Prisma.PromotionUncheckedUpdateManyInput>;
    where?: Prisma.PromotionWhereInput;
    limit?: number;
};
export type PromotionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionSelect<ExtArgs> | null;
    omit?: Prisma.PromotionOmit<ExtArgs> | null;
    include?: Prisma.PromotionInclude<ExtArgs> | null;
    where: Prisma.PromotionWhereUniqueInput;
    create: Prisma.XOR<Prisma.PromotionCreateInput, Prisma.PromotionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PromotionUpdateInput, Prisma.PromotionUncheckedUpdateInput>;
};
export type PromotionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionSelect<ExtArgs> | null;
    omit?: Prisma.PromotionOmit<ExtArgs> | null;
    include?: Prisma.PromotionInclude<ExtArgs> | null;
    where: Prisma.PromotionWhereUniqueInput;
};
export type PromotionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PromotionWhereInput;
    limit?: number;
};
export type Promotion$usagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionUsageSelect<ExtArgs> | null;
    omit?: Prisma.PromotionUsageOmit<ExtArgs> | null;
    include?: Prisma.PromotionUsageInclude<ExtArgs> | null;
    where?: Prisma.PromotionUsageWhereInput;
    orderBy?: Prisma.PromotionUsageOrderByWithRelationInput | Prisma.PromotionUsageOrderByWithRelationInput[];
    cursor?: Prisma.PromotionUsageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PromotionUsageScalarFieldEnum | Prisma.PromotionUsageScalarFieldEnum[];
};
export type PromotionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionSelect<ExtArgs> | null;
    omit?: Prisma.PromotionOmit<ExtArgs> | null;
    include?: Prisma.PromotionInclude<ExtArgs> | null;
};
