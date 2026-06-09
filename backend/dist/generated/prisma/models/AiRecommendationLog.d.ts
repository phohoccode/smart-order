import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AiRecommendationLogModel = runtime.Types.Result.DefaultSelection<Prisma.$AiRecommendationLogPayload>;
export type AggregateAiRecommendationLog = {
    _count: AiRecommendationLogCountAggregateOutputType | null;
    _min: AiRecommendationLogMinAggregateOutputType | null;
    _max: AiRecommendationLogMaxAggregateOutputType | null;
};
export type AiRecommendationLogMinAggregateOutputType = {
    id: string | null;
    customerId: string | null;
    prompt: string | null;
    createdAt: Date | null;
};
export type AiRecommendationLogMaxAggregateOutputType = {
    id: string | null;
    customerId: string | null;
    prompt: string | null;
    createdAt: Date | null;
};
export type AiRecommendationLogCountAggregateOutputType = {
    id: number;
    customerId: number;
    prompt: number;
    response: number;
    createdAt: number;
    _all: number;
};
export type AiRecommendationLogMinAggregateInputType = {
    id?: true;
    customerId?: true;
    prompt?: true;
    createdAt?: true;
};
export type AiRecommendationLogMaxAggregateInputType = {
    id?: true;
    customerId?: true;
    prompt?: true;
    createdAt?: true;
};
export type AiRecommendationLogCountAggregateInputType = {
    id?: true;
    customerId?: true;
    prompt?: true;
    response?: true;
    createdAt?: true;
    _all?: true;
};
export type AiRecommendationLogAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AiRecommendationLogWhereInput;
    orderBy?: Prisma.AiRecommendationLogOrderByWithRelationInput | Prisma.AiRecommendationLogOrderByWithRelationInput[];
    cursor?: Prisma.AiRecommendationLogWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AiRecommendationLogCountAggregateInputType;
    _min?: AiRecommendationLogMinAggregateInputType;
    _max?: AiRecommendationLogMaxAggregateInputType;
};
export type GetAiRecommendationLogAggregateType<T extends AiRecommendationLogAggregateArgs> = {
    [P in keyof T & keyof AggregateAiRecommendationLog]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAiRecommendationLog[P]> : Prisma.GetScalarType<T[P], AggregateAiRecommendationLog[P]>;
};
export type AiRecommendationLogGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AiRecommendationLogWhereInput;
    orderBy?: Prisma.AiRecommendationLogOrderByWithAggregationInput | Prisma.AiRecommendationLogOrderByWithAggregationInput[];
    by: Prisma.AiRecommendationLogScalarFieldEnum[] | Prisma.AiRecommendationLogScalarFieldEnum;
    having?: Prisma.AiRecommendationLogScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AiRecommendationLogCountAggregateInputType | true;
    _min?: AiRecommendationLogMinAggregateInputType;
    _max?: AiRecommendationLogMaxAggregateInputType;
};
export type AiRecommendationLogGroupByOutputType = {
    id: string;
    customerId: string | null;
    prompt: string;
    response: runtime.JsonValue | null;
    createdAt: Date;
    _count: AiRecommendationLogCountAggregateOutputType | null;
    _min: AiRecommendationLogMinAggregateOutputType | null;
    _max: AiRecommendationLogMaxAggregateOutputType | null;
};
export type GetAiRecommendationLogGroupByPayload<T extends AiRecommendationLogGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AiRecommendationLogGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AiRecommendationLogGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AiRecommendationLogGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AiRecommendationLogGroupByOutputType[P]>;
}>>;
export type AiRecommendationLogWhereInput = {
    AND?: Prisma.AiRecommendationLogWhereInput | Prisma.AiRecommendationLogWhereInput[];
    OR?: Prisma.AiRecommendationLogWhereInput[];
    NOT?: Prisma.AiRecommendationLogWhereInput | Prisma.AiRecommendationLogWhereInput[];
    id?: Prisma.StringFilter<"AiRecommendationLog"> | string;
    customerId?: Prisma.StringNullableFilter<"AiRecommendationLog"> | string | null;
    prompt?: Prisma.StringFilter<"AiRecommendationLog"> | string;
    response?: Prisma.JsonNullableFilter<"AiRecommendationLog">;
    createdAt?: Prisma.DateTimeFilter<"AiRecommendationLog"> | Date | string;
    customer?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
};
export type AiRecommendationLogOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    customerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    prompt?: Prisma.SortOrder;
    response?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    customer?: Prisma.UserOrderByWithRelationInput;
    _relevance?: Prisma.AiRecommendationLogOrderByRelevanceInput;
};
export type AiRecommendationLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.AiRecommendationLogWhereInput | Prisma.AiRecommendationLogWhereInput[];
    OR?: Prisma.AiRecommendationLogWhereInput[];
    NOT?: Prisma.AiRecommendationLogWhereInput | Prisma.AiRecommendationLogWhereInput[];
    customerId?: Prisma.StringNullableFilter<"AiRecommendationLog"> | string | null;
    prompt?: Prisma.StringFilter<"AiRecommendationLog"> | string;
    response?: Prisma.JsonNullableFilter<"AiRecommendationLog">;
    createdAt?: Prisma.DateTimeFilter<"AiRecommendationLog"> | Date | string;
    customer?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
}, "id">;
export type AiRecommendationLogOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    customerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    prompt?: Prisma.SortOrder;
    response?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.AiRecommendationLogCountOrderByAggregateInput;
    _max?: Prisma.AiRecommendationLogMaxOrderByAggregateInput;
    _min?: Prisma.AiRecommendationLogMinOrderByAggregateInput;
};
export type AiRecommendationLogScalarWhereWithAggregatesInput = {
    AND?: Prisma.AiRecommendationLogScalarWhereWithAggregatesInput | Prisma.AiRecommendationLogScalarWhereWithAggregatesInput[];
    OR?: Prisma.AiRecommendationLogScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AiRecommendationLogScalarWhereWithAggregatesInput | Prisma.AiRecommendationLogScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"AiRecommendationLog"> | string;
    customerId?: Prisma.StringNullableWithAggregatesFilter<"AiRecommendationLog"> | string | null;
    prompt?: Prisma.StringWithAggregatesFilter<"AiRecommendationLog"> | string;
    response?: Prisma.JsonNullableWithAggregatesFilter<"AiRecommendationLog">;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"AiRecommendationLog"> | Date | string;
};
export type AiRecommendationLogCreateInput = {
    id?: string;
    prompt: string;
    response?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    customer?: Prisma.UserCreateNestedOneWithoutAiRecommendationLogsInput;
};
export type AiRecommendationLogUncheckedCreateInput = {
    id?: string;
    customerId?: string | null;
    prompt: string;
    response?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
};
export type AiRecommendationLogUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    prompt?: Prisma.StringFieldUpdateOperationsInput | string;
    response?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    customer?: Prisma.UserUpdateOneWithoutAiRecommendationLogsNestedInput;
};
export type AiRecommendationLogUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    customerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    prompt?: Prisma.StringFieldUpdateOperationsInput | string;
    response?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AiRecommendationLogCreateManyInput = {
    id?: string;
    customerId?: string | null;
    prompt: string;
    response?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
};
export type AiRecommendationLogUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    prompt?: Prisma.StringFieldUpdateOperationsInput | string;
    response?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AiRecommendationLogUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    customerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    prompt?: Prisma.StringFieldUpdateOperationsInput | string;
    response?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AiRecommendationLogListRelationFilter = {
    every?: Prisma.AiRecommendationLogWhereInput;
    some?: Prisma.AiRecommendationLogWhereInput;
    none?: Prisma.AiRecommendationLogWhereInput;
};
export type AiRecommendationLogOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AiRecommendationLogOrderByRelevanceInput = {
    fields: Prisma.AiRecommendationLogOrderByRelevanceFieldEnum | Prisma.AiRecommendationLogOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type AiRecommendationLogCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    customerId?: Prisma.SortOrder;
    prompt?: Prisma.SortOrder;
    response?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AiRecommendationLogMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    customerId?: Prisma.SortOrder;
    prompt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AiRecommendationLogMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    customerId?: Prisma.SortOrder;
    prompt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AiRecommendationLogCreateNestedManyWithoutCustomerInput = {
    create?: Prisma.XOR<Prisma.AiRecommendationLogCreateWithoutCustomerInput, Prisma.AiRecommendationLogUncheckedCreateWithoutCustomerInput> | Prisma.AiRecommendationLogCreateWithoutCustomerInput[] | Prisma.AiRecommendationLogUncheckedCreateWithoutCustomerInput[];
    connectOrCreate?: Prisma.AiRecommendationLogCreateOrConnectWithoutCustomerInput | Prisma.AiRecommendationLogCreateOrConnectWithoutCustomerInput[];
    createMany?: Prisma.AiRecommendationLogCreateManyCustomerInputEnvelope;
    connect?: Prisma.AiRecommendationLogWhereUniqueInput | Prisma.AiRecommendationLogWhereUniqueInput[];
};
export type AiRecommendationLogUncheckedCreateNestedManyWithoutCustomerInput = {
    create?: Prisma.XOR<Prisma.AiRecommendationLogCreateWithoutCustomerInput, Prisma.AiRecommendationLogUncheckedCreateWithoutCustomerInput> | Prisma.AiRecommendationLogCreateWithoutCustomerInput[] | Prisma.AiRecommendationLogUncheckedCreateWithoutCustomerInput[];
    connectOrCreate?: Prisma.AiRecommendationLogCreateOrConnectWithoutCustomerInput | Prisma.AiRecommendationLogCreateOrConnectWithoutCustomerInput[];
    createMany?: Prisma.AiRecommendationLogCreateManyCustomerInputEnvelope;
    connect?: Prisma.AiRecommendationLogWhereUniqueInput | Prisma.AiRecommendationLogWhereUniqueInput[];
};
export type AiRecommendationLogUpdateManyWithoutCustomerNestedInput = {
    create?: Prisma.XOR<Prisma.AiRecommendationLogCreateWithoutCustomerInput, Prisma.AiRecommendationLogUncheckedCreateWithoutCustomerInput> | Prisma.AiRecommendationLogCreateWithoutCustomerInput[] | Prisma.AiRecommendationLogUncheckedCreateWithoutCustomerInput[];
    connectOrCreate?: Prisma.AiRecommendationLogCreateOrConnectWithoutCustomerInput | Prisma.AiRecommendationLogCreateOrConnectWithoutCustomerInput[];
    upsert?: Prisma.AiRecommendationLogUpsertWithWhereUniqueWithoutCustomerInput | Prisma.AiRecommendationLogUpsertWithWhereUniqueWithoutCustomerInput[];
    createMany?: Prisma.AiRecommendationLogCreateManyCustomerInputEnvelope;
    set?: Prisma.AiRecommendationLogWhereUniqueInput | Prisma.AiRecommendationLogWhereUniqueInput[];
    disconnect?: Prisma.AiRecommendationLogWhereUniqueInput | Prisma.AiRecommendationLogWhereUniqueInput[];
    delete?: Prisma.AiRecommendationLogWhereUniqueInput | Prisma.AiRecommendationLogWhereUniqueInput[];
    connect?: Prisma.AiRecommendationLogWhereUniqueInput | Prisma.AiRecommendationLogWhereUniqueInput[];
    update?: Prisma.AiRecommendationLogUpdateWithWhereUniqueWithoutCustomerInput | Prisma.AiRecommendationLogUpdateWithWhereUniqueWithoutCustomerInput[];
    updateMany?: Prisma.AiRecommendationLogUpdateManyWithWhereWithoutCustomerInput | Prisma.AiRecommendationLogUpdateManyWithWhereWithoutCustomerInput[];
    deleteMany?: Prisma.AiRecommendationLogScalarWhereInput | Prisma.AiRecommendationLogScalarWhereInput[];
};
export type AiRecommendationLogUncheckedUpdateManyWithoutCustomerNestedInput = {
    create?: Prisma.XOR<Prisma.AiRecommendationLogCreateWithoutCustomerInput, Prisma.AiRecommendationLogUncheckedCreateWithoutCustomerInput> | Prisma.AiRecommendationLogCreateWithoutCustomerInput[] | Prisma.AiRecommendationLogUncheckedCreateWithoutCustomerInput[];
    connectOrCreate?: Prisma.AiRecommendationLogCreateOrConnectWithoutCustomerInput | Prisma.AiRecommendationLogCreateOrConnectWithoutCustomerInput[];
    upsert?: Prisma.AiRecommendationLogUpsertWithWhereUniqueWithoutCustomerInput | Prisma.AiRecommendationLogUpsertWithWhereUniqueWithoutCustomerInput[];
    createMany?: Prisma.AiRecommendationLogCreateManyCustomerInputEnvelope;
    set?: Prisma.AiRecommendationLogWhereUniqueInput | Prisma.AiRecommendationLogWhereUniqueInput[];
    disconnect?: Prisma.AiRecommendationLogWhereUniqueInput | Prisma.AiRecommendationLogWhereUniqueInput[];
    delete?: Prisma.AiRecommendationLogWhereUniqueInput | Prisma.AiRecommendationLogWhereUniqueInput[];
    connect?: Prisma.AiRecommendationLogWhereUniqueInput | Prisma.AiRecommendationLogWhereUniqueInput[];
    update?: Prisma.AiRecommendationLogUpdateWithWhereUniqueWithoutCustomerInput | Prisma.AiRecommendationLogUpdateWithWhereUniqueWithoutCustomerInput[];
    updateMany?: Prisma.AiRecommendationLogUpdateManyWithWhereWithoutCustomerInput | Prisma.AiRecommendationLogUpdateManyWithWhereWithoutCustomerInput[];
    deleteMany?: Prisma.AiRecommendationLogScalarWhereInput | Prisma.AiRecommendationLogScalarWhereInput[];
};
export type AiRecommendationLogCreateWithoutCustomerInput = {
    id?: string;
    prompt: string;
    response?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
};
export type AiRecommendationLogUncheckedCreateWithoutCustomerInput = {
    id?: string;
    prompt: string;
    response?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
};
export type AiRecommendationLogCreateOrConnectWithoutCustomerInput = {
    where: Prisma.AiRecommendationLogWhereUniqueInput;
    create: Prisma.XOR<Prisma.AiRecommendationLogCreateWithoutCustomerInput, Prisma.AiRecommendationLogUncheckedCreateWithoutCustomerInput>;
};
export type AiRecommendationLogCreateManyCustomerInputEnvelope = {
    data: Prisma.AiRecommendationLogCreateManyCustomerInput | Prisma.AiRecommendationLogCreateManyCustomerInput[];
    skipDuplicates?: boolean;
};
export type AiRecommendationLogUpsertWithWhereUniqueWithoutCustomerInput = {
    where: Prisma.AiRecommendationLogWhereUniqueInput;
    update: Prisma.XOR<Prisma.AiRecommendationLogUpdateWithoutCustomerInput, Prisma.AiRecommendationLogUncheckedUpdateWithoutCustomerInput>;
    create: Prisma.XOR<Prisma.AiRecommendationLogCreateWithoutCustomerInput, Prisma.AiRecommendationLogUncheckedCreateWithoutCustomerInput>;
};
export type AiRecommendationLogUpdateWithWhereUniqueWithoutCustomerInput = {
    where: Prisma.AiRecommendationLogWhereUniqueInput;
    data: Prisma.XOR<Prisma.AiRecommendationLogUpdateWithoutCustomerInput, Prisma.AiRecommendationLogUncheckedUpdateWithoutCustomerInput>;
};
export type AiRecommendationLogUpdateManyWithWhereWithoutCustomerInput = {
    where: Prisma.AiRecommendationLogScalarWhereInput;
    data: Prisma.XOR<Prisma.AiRecommendationLogUpdateManyMutationInput, Prisma.AiRecommendationLogUncheckedUpdateManyWithoutCustomerInput>;
};
export type AiRecommendationLogScalarWhereInput = {
    AND?: Prisma.AiRecommendationLogScalarWhereInput | Prisma.AiRecommendationLogScalarWhereInput[];
    OR?: Prisma.AiRecommendationLogScalarWhereInput[];
    NOT?: Prisma.AiRecommendationLogScalarWhereInput | Prisma.AiRecommendationLogScalarWhereInput[];
    id?: Prisma.StringFilter<"AiRecommendationLog"> | string;
    customerId?: Prisma.StringNullableFilter<"AiRecommendationLog"> | string | null;
    prompt?: Prisma.StringFilter<"AiRecommendationLog"> | string;
    response?: Prisma.JsonNullableFilter<"AiRecommendationLog">;
    createdAt?: Prisma.DateTimeFilter<"AiRecommendationLog"> | Date | string;
};
export type AiRecommendationLogCreateManyCustomerInput = {
    id?: string;
    prompt: string;
    response?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
};
export type AiRecommendationLogUpdateWithoutCustomerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    prompt?: Prisma.StringFieldUpdateOperationsInput | string;
    response?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AiRecommendationLogUncheckedUpdateWithoutCustomerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    prompt?: Prisma.StringFieldUpdateOperationsInput | string;
    response?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AiRecommendationLogUncheckedUpdateManyWithoutCustomerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    prompt?: Prisma.StringFieldUpdateOperationsInput | string;
    response?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AiRecommendationLogSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    customerId?: boolean;
    prompt?: boolean;
    response?: boolean;
    createdAt?: boolean;
    customer?: boolean | Prisma.AiRecommendationLog$customerArgs<ExtArgs>;
}, ExtArgs["result"]["aiRecommendationLog"]>;
export type AiRecommendationLogSelectScalar = {
    id?: boolean;
    customerId?: boolean;
    prompt?: boolean;
    response?: boolean;
    createdAt?: boolean;
};
export type AiRecommendationLogOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "customerId" | "prompt" | "response" | "createdAt", ExtArgs["result"]["aiRecommendationLog"]>;
export type AiRecommendationLogInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    customer?: boolean | Prisma.AiRecommendationLog$customerArgs<ExtArgs>;
};
export type $AiRecommendationLogPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AiRecommendationLog";
    objects: {
        customer: Prisma.$UserPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        customerId: string | null;
        prompt: string;
        response: runtime.JsonValue | null;
        createdAt: Date;
    }, ExtArgs["result"]["aiRecommendationLog"]>;
    composites: {};
};
export type AiRecommendationLogGetPayload<S extends boolean | null | undefined | AiRecommendationLogDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AiRecommendationLogPayload, S>;
export type AiRecommendationLogCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AiRecommendationLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AiRecommendationLogCountAggregateInputType | true;
};
export interface AiRecommendationLogDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AiRecommendationLog'];
        meta: {
            name: 'AiRecommendationLog';
        };
    };
    findUnique<T extends AiRecommendationLogFindUniqueArgs>(args: Prisma.SelectSubset<T, AiRecommendationLogFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AiRecommendationLogClient<runtime.Types.Result.GetResult<Prisma.$AiRecommendationLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AiRecommendationLogFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AiRecommendationLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AiRecommendationLogClient<runtime.Types.Result.GetResult<Prisma.$AiRecommendationLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AiRecommendationLogFindFirstArgs>(args?: Prisma.SelectSubset<T, AiRecommendationLogFindFirstArgs<ExtArgs>>): Prisma.Prisma__AiRecommendationLogClient<runtime.Types.Result.GetResult<Prisma.$AiRecommendationLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AiRecommendationLogFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AiRecommendationLogFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AiRecommendationLogClient<runtime.Types.Result.GetResult<Prisma.$AiRecommendationLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AiRecommendationLogFindManyArgs>(args?: Prisma.SelectSubset<T, AiRecommendationLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AiRecommendationLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AiRecommendationLogCreateArgs>(args: Prisma.SelectSubset<T, AiRecommendationLogCreateArgs<ExtArgs>>): Prisma.Prisma__AiRecommendationLogClient<runtime.Types.Result.GetResult<Prisma.$AiRecommendationLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AiRecommendationLogCreateManyArgs>(args?: Prisma.SelectSubset<T, AiRecommendationLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends AiRecommendationLogDeleteArgs>(args: Prisma.SelectSubset<T, AiRecommendationLogDeleteArgs<ExtArgs>>): Prisma.Prisma__AiRecommendationLogClient<runtime.Types.Result.GetResult<Prisma.$AiRecommendationLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AiRecommendationLogUpdateArgs>(args: Prisma.SelectSubset<T, AiRecommendationLogUpdateArgs<ExtArgs>>): Prisma.Prisma__AiRecommendationLogClient<runtime.Types.Result.GetResult<Prisma.$AiRecommendationLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AiRecommendationLogDeleteManyArgs>(args?: Prisma.SelectSubset<T, AiRecommendationLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AiRecommendationLogUpdateManyArgs>(args: Prisma.SelectSubset<T, AiRecommendationLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends AiRecommendationLogUpsertArgs>(args: Prisma.SelectSubset<T, AiRecommendationLogUpsertArgs<ExtArgs>>): Prisma.Prisma__AiRecommendationLogClient<runtime.Types.Result.GetResult<Prisma.$AiRecommendationLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AiRecommendationLogCountArgs>(args?: Prisma.Subset<T, AiRecommendationLogCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AiRecommendationLogCountAggregateOutputType> : number>;
    aggregate<T extends AiRecommendationLogAggregateArgs>(args: Prisma.Subset<T, AiRecommendationLogAggregateArgs>): Prisma.PrismaPromise<GetAiRecommendationLogAggregateType<T>>;
    groupBy<T extends AiRecommendationLogGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AiRecommendationLogGroupByArgs['orderBy'];
    } : {
        orderBy?: AiRecommendationLogGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AiRecommendationLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAiRecommendationLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AiRecommendationLogFieldRefs;
}
export interface Prisma__AiRecommendationLogClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    customer<T extends Prisma.AiRecommendationLog$customerArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AiRecommendationLog$customerArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AiRecommendationLogFieldRefs {
    readonly id: Prisma.FieldRef<"AiRecommendationLog", 'String'>;
    readonly customerId: Prisma.FieldRef<"AiRecommendationLog", 'String'>;
    readonly prompt: Prisma.FieldRef<"AiRecommendationLog", 'String'>;
    readonly response: Prisma.FieldRef<"AiRecommendationLog", 'Json'>;
    readonly createdAt: Prisma.FieldRef<"AiRecommendationLog", 'DateTime'>;
}
export type AiRecommendationLogFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AiRecommendationLogSelect<ExtArgs> | null;
    omit?: Prisma.AiRecommendationLogOmit<ExtArgs> | null;
    include?: Prisma.AiRecommendationLogInclude<ExtArgs> | null;
    where: Prisma.AiRecommendationLogWhereUniqueInput;
};
export type AiRecommendationLogFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AiRecommendationLogSelect<ExtArgs> | null;
    omit?: Prisma.AiRecommendationLogOmit<ExtArgs> | null;
    include?: Prisma.AiRecommendationLogInclude<ExtArgs> | null;
    where: Prisma.AiRecommendationLogWhereUniqueInput;
};
export type AiRecommendationLogFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AiRecommendationLogSelect<ExtArgs> | null;
    omit?: Prisma.AiRecommendationLogOmit<ExtArgs> | null;
    include?: Prisma.AiRecommendationLogInclude<ExtArgs> | null;
    where?: Prisma.AiRecommendationLogWhereInput;
    orderBy?: Prisma.AiRecommendationLogOrderByWithRelationInput | Prisma.AiRecommendationLogOrderByWithRelationInput[];
    cursor?: Prisma.AiRecommendationLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AiRecommendationLogScalarFieldEnum | Prisma.AiRecommendationLogScalarFieldEnum[];
};
export type AiRecommendationLogFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AiRecommendationLogSelect<ExtArgs> | null;
    omit?: Prisma.AiRecommendationLogOmit<ExtArgs> | null;
    include?: Prisma.AiRecommendationLogInclude<ExtArgs> | null;
    where?: Prisma.AiRecommendationLogWhereInput;
    orderBy?: Prisma.AiRecommendationLogOrderByWithRelationInput | Prisma.AiRecommendationLogOrderByWithRelationInput[];
    cursor?: Prisma.AiRecommendationLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AiRecommendationLogScalarFieldEnum | Prisma.AiRecommendationLogScalarFieldEnum[];
};
export type AiRecommendationLogFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AiRecommendationLogSelect<ExtArgs> | null;
    omit?: Prisma.AiRecommendationLogOmit<ExtArgs> | null;
    include?: Prisma.AiRecommendationLogInclude<ExtArgs> | null;
    where?: Prisma.AiRecommendationLogWhereInput;
    orderBy?: Prisma.AiRecommendationLogOrderByWithRelationInput | Prisma.AiRecommendationLogOrderByWithRelationInput[];
    cursor?: Prisma.AiRecommendationLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AiRecommendationLogScalarFieldEnum | Prisma.AiRecommendationLogScalarFieldEnum[];
};
export type AiRecommendationLogCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AiRecommendationLogSelect<ExtArgs> | null;
    omit?: Prisma.AiRecommendationLogOmit<ExtArgs> | null;
    include?: Prisma.AiRecommendationLogInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AiRecommendationLogCreateInput, Prisma.AiRecommendationLogUncheckedCreateInput>;
};
export type AiRecommendationLogCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AiRecommendationLogCreateManyInput | Prisma.AiRecommendationLogCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AiRecommendationLogUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AiRecommendationLogSelect<ExtArgs> | null;
    omit?: Prisma.AiRecommendationLogOmit<ExtArgs> | null;
    include?: Prisma.AiRecommendationLogInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AiRecommendationLogUpdateInput, Prisma.AiRecommendationLogUncheckedUpdateInput>;
    where: Prisma.AiRecommendationLogWhereUniqueInput;
};
export type AiRecommendationLogUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AiRecommendationLogUpdateManyMutationInput, Prisma.AiRecommendationLogUncheckedUpdateManyInput>;
    where?: Prisma.AiRecommendationLogWhereInput;
    limit?: number;
};
export type AiRecommendationLogUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AiRecommendationLogSelect<ExtArgs> | null;
    omit?: Prisma.AiRecommendationLogOmit<ExtArgs> | null;
    include?: Prisma.AiRecommendationLogInclude<ExtArgs> | null;
    where: Prisma.AiRecommendationLogWhereUniqueInput;
    create: Prisma.XOR<Prisma.AiRecommendationLogCreateInput, Prisma.AiRecommendationLogUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AiRecommendationLogUpdateInput, Prisma.AiRecommendationLogUncheckedUpdateInput>;
};
export type AiRecommendationLogDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AiRecommendationLogSelect<ExtArgs> | null;
    omit?: Prisma.AiRecommendationLogOmit<ExtArgs> | null;
    include?: Prisma.AiRecommendationLogInclude<ExtArgs> | null;
    where: Prisma.AiRecommendationLogWhereUniqueInput;
};
export type AiRecommendationLogDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AiRecommendationLogWhereInput;
    limit?: number;
};
export type AiRecommendationLog$customerArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type AiRecommendationLogDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AiRecommendationLogSelect<ExtArgs> | null;
    omit?: Prisma.AiRecommendationLogOmit<ExtArgs> | null;
    include?: Prisma.AiRecommendationLogInclude<ExtArgs> | null;
};
