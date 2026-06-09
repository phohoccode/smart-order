import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type EmailLogModel = runtime.Types.Result.DefaultSelection<Prisma.$EmailLogPayload>;
export type AggregateEmailLog = {
    _count: EmailLogCountAggregateOutputType | null;
    _min: EmailLogMinAggregateOutputType | null;
    _max: EmailLogMaxAggregateOutputType | null;
};
export type EmailLogMinAggregateOutputType = {
    id: string | null;
    to: string | null;
    subject: string | null;
    status: string | null;
    error: string | null;
    createdAt: Date | null;
};
export type EmailLogMaxAggregateOutputType = {
    id: string | null;
    to: string | null;
    subject: string | null;
    status: string | null;
    error: string | null;
    createdAt: Date | null;
};
export type EmailLogCountAggregateOutputType = {
    id: number;
    to: number;
    subject: number;
    status: number;
    error: number;
    createdAt: number;
    _all: number;
};
export type EmailLogMinAggregateInputType = {
    id?: true;
    to?: true;
    subject?: true;
    status?: true;
    error?: true;
    createdAt?: true;
};
export type EmailLogMaxAggregateInputType = {
    id?: true;
    to?: true;
    subject?: true;
    status?: true;
    error?: true;
    createdAt?: true;
};
export type EmailLogCountAggregateInputType = {
    id?: true;
    to?: true;
    subject?: true;
    status?: true;
    error?: true;
    createdAt?: true;
    _all?: true;
};
export type EmailLogAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmailLogWhereInput;
    orderBy?: Prisma.EmailLogOrderByWithRelationInput | Prisma.EmailLogOrderByWithRelationInput[];
    cursor?: Prisma.EmailLogWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | EmailLogCountAggregateInputType;
    _min?: EmailLogMinAggregateInputType;
    _max?: EmailLogMaxAggregateInputType;
};
export type GetEmailLogAggregateType<T extends EmailLogAggregateArgs> = {
    [P in keyof T & keyof AggregateEmailLog]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEmailLog[P]> : Prisma.GetScalarType<T[P], AggregateEmailLog[P]>;
};
export type EmailLogGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmailLogWhereInput;
    orderBy?: Prisma.EmailLogOrderByWithAggregationInput | Prisma.EmailLogOrderByWithAggregationInput[];
    by: Prisma.EmailLogScalarFieldEnum[] | Prisma.EmailLogScalarFieldEnum;
    having?: Prisma.EmailLogScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EmailLogCountAggregateInputType | true;
    _min?: EmailLogMinAggregateInputType;
    _max?: EmailLogMaxAggregateInputType;
};
export type EmailLogGroupByOutputType = {
    id: string;
    to: string;
    subject: string;
    status: string;
    error: string | null;
    createdAt: Date;
    _count: EmailLogCountAggregateOutputType | null;
    _min: EmailLogMinAggregateOutputType | null;
    _max: EmailLogMaxAggregateOutputType | null;
};
export type GetEmailLogGroupByPayload<T extends EmailLogGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EmailLogGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EmailLogGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EmailLogGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EmailLogGroupByOutputType[P]>;
}>>;
export type EmailLogWhereInput = {
    AND?: Prisma.EmailLogWhereInput | Prisma.EmailLogWhereInput[];
    OR?: Prisma.EmailLogWhereInput[];
    NOT?: Prisma.EmailLogWhereInput | Prisma.EmailLogWhereInput[];
    id?: Prisma.StringFilter<"EmailLog"> | string;
    to?: Prisma.StringFilter<"EmailLog"> | string;
    subject?: Prisma.StringFilter<"EmailLog"> | string;
    status?: Prisma.StringFilter<"EmailLog"> | string;
    error?: Prisma.StringNullableFilter<"EmailLog"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"EmailLog"> | Date | string;
};
export type EmailLogOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    to?: Prisma.SortOrder;
    subject?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    error?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _relevance?: Prisma.EmailLogOrderByRelevanceInput;
};
export type EmailLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.EmailLogWhereInput | Prisma.EmailLogWhereInput[];
    OR?: Prisma.EmailLogWhereInput[];
    NOT?: Prisma.EmailLogWhereInput | Prisma.EmailLogWhereInput[];
    to?: Prisma.StringFilter<"EmailLog"> | string;
    subject?: Prisma.StringFilter<"EmailLog"> | string;
    status?: Prisma.StringFilter<"EmailLog"> | string;
    error?: Prisma.StringNullableFilter<"EmailLog"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"EmailLog"> | Date | string;
}, "id">;
export type EmailLogOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    to?: Prisma.SortOrder;
    subject?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    error?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.EmailLogCountOrderByAggregateInput;
    _max?: Prisma.EmailLogMaxOrderByAggregateInput;
    _min?: Prisma.EmailLogMinOrderByAggregateInput;
};
export type EmailLogScalarWhereWithAggregatesInput = {
    AND?: Prisma.EmailLogScalarWhereWithAggregatesInput | Prisma.EmailLogScalarWhereWithAggregatesInput[];
    OR?: Prisma.EmailLogScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EmailLogScalarWhereWithAggregatesInput | Prisma.EmailLogScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"EmailLog"> | string;
    to?: Prisma.StringWithAggregatesFilter<"EmailLog"> | string;
    subject?: Prisma.StringWithAggregatesFilter<"EmailLog"> | string;
    status?: Prisma.StringWithAggregatesFilter<"EmailLog"> | string;
    error?: Prisma.StringNullableWithAggregatesFilter<"EmailLog"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"EmailLog"> | Date | string;
};
export type EmailLogCreateInput = {
    id?: string;
    to: string;
    subject: string;
    status: string;
    error?: string | null;
    createdAt?: Date | string;
};
export type EmailLogUncheckedCreateInput = {
    id?: string;
    to: string;
    subject: string;
    status: string;
    error?: string | null;
    createdAt?: Date | string;
};
export type EmailLogUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    to?: Prisma.StringFieldUpdateOperationsInput | string;
    subject?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmailLogUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    to?: Prisma.StringFieldUpdateOperationsInput | string;
    subject?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmailLogCreateManyInput = {
    id?: string;
    to: string;
    subject: string;
    status: string;
    error?: string | null;
    createdAt?: Date | string;
};
export type EmailLogUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    to?: Prisma.StringFieldUpdateOperationsInput | string;
    subject?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmailLogUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    to?: Prisma.StringFieldUpdateOperationsInput | string;
    subject?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmailLogOrderByRelevanceInput = {
    fields: Prisma.EmailLogOrderByRelevanceFieldEnum | Prisma.EmailLogOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type EmailLogCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    to?: Prisma.SortOrder;
    subject?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    error?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type EmailLogMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    to?: Prisma.SortOrder;
    subject?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    error?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type EmailLogMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    to?: Prisma.SortOrder;
    subject?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    error?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type EmailLogSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    to?: boolean;
    subject?: boolean;
    status?: boolean;
    error?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["emailLog"]>;
export type EmailLogSelectScalar = {
    id?: boolean;
    to?: boolean;
    subject?: boolean;
    status?: boolean;
    error?: boolean;
    createdAt?: boolean;
};
export type EmailLogOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "to" | "subject" | "status" | "error" | "createdAt", ExtArgs["result"]["emailLog"]>;
export type $EmailLogPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "EmailLog";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        to: string;
        subject: string;
        status: string;
        error: string | null;
        createdAt: Date;
    }, ExtArgs["result"]["emailLog"]>;
    composites: {};
};
export type EmailLogGetPayload<S extends boolean | null | undefined | EmailLogDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EmailLogPayload, S>;
export type EmailLogCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EmailLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EmailLogCountAggregateInputType | true;
};
export interface EmailLogDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['EmailLog'];
        meta: {
            name: 'EmailLog';
        };
    };
    findUnique<T extends EmailLogFindUniqueArgs>(args: Prisma.SelectSubset<T, EmailLogFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EmailLogClient<runtime.Types.Result.GetResult<Prisma.$EmailLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends EmailLogFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EmailLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EmailLogClient<runtime.Types.Result.GetResult<Prisma.$EmailLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends EmailLogFindFirstArgs>(args?: Prisma.SelectSubset<T, EmailLogFindFirstArgs<ExtArgs>>): Prisma.Prisma__EmailLogClient<runtime.Types.Result.GetResult<Prisma.$EmailLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends EmailLogFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EmailLogFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EmailLogClient<runtime.Types.Result.GetResult<Prisma.$EmailLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends EmailLogFindManyArgs>(args?: Prisma.SelectSubset<T, EmailLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmailLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends EmailLogCreateArgs>(args: Prisma.SelectSubset<T, EmailLogCreateArgs<ExtArgs>>): Prisma.Prisma__EmailLogClient<runtime.Types.Result.GetResult<Prisma.$EmailLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends EmailLogCreateManyArgs>(args?: Prisma.SelectSubset<T, EmailLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends EmailLogDeleteArgs>(args: Prisma.SelectSubset<T, EmailLogDeleteArgs<ExtArgs>>): Prisma.Prisma__EmailLogClient<runtime.Types.Result.GetResult<Prisma.$EmailLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends EmailLogUpdateArgs>(args: Prisma.SelectSubset<T, EmailLogUpdateArgs<ExtArgs>>): Prisma.Prisma__EmailLogClient<runtime.Types.Result.GetResult<Prisma.$EmailLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends EmailLogDeleteManyArgs>(args?: Prisma.SelectSubset<T, EmailLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends EmailLogUpdateManyArgs>(args: Prisma.SelectSubset<T, EmailLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends EmailLogUpsertArgs>(args: Prisma.SelectSubset<T, EmailLogUpsertArgs<ExtArgs>>): Prisma.Prisma__EmailLogClient<runtime.Types.Result.GetResult<Prisma.$EmailLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends EmailLogCountArgs>(args?: Prisma.Subset<T, EmailLogCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EmailLogCountAggregateOutputType> : number>;
    aggregate<T extends EmailLogAggregateArgs>(args: Prisma.Subset<T, EmailLogAggregateArgs>): Prisma.PrismaPromise<GetEmailLogAggregateType<T>>;
    groupBy<T extends EmailLogGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EmailLogGroupByArgs['orderBy'];
    } : {
        orderBy?: EmailLogGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EmailLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmailLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: EmailLogFieldRefs;
}
export interface Prisma__EmailLogClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface EmailLogFieldRefs {
    readonly id: Prisma.FieldRef<"EmailLog", 'String'>;
    readonly to: Prisma.FieldRef<"EmailLog", 'String'>;
    readonly subject: Prisma.FieldRef<"EmailLog", 'String'>;
    readonly status: Prisma.FieldRef<"EmailLog", 'String'>;
    readonly error: Prisma.FieldRef<"EmailLog", 'String'>;
    readonly createdAt: Prisma.FieldRef<"EmailLog", 'DateTime'>;
}
export type EmailLogFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmailLogSelect<ExtArgs> | null;
    omit?: Prisma.EmailLogOmit<ExtArgs> | null;
    where: Prisma.EmailLogWhereUniqueInput;
};
export type EmailLogFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmailLogSelect<ExtArgs> | null;
    omit?: Prisma.EmailLogOmit<ExtArgs> | null;
    where: Prisma.EmailLogWhereUniqueInput;
};
export type EmailLogFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmailLogSelect<ExtArgs> | null;
    omit?: Prisma.EmailLogOmit<ExtArgs> | null;
    where?: Prisma.EmailLogWhereInput;
    orderBy?: Prisma.EmailLogOrderByWithRelationInput | Prisma.EmailLogOrderByWithRelationInput[];
    cursor?: Prisma.EmailLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmailLogScalarFieldEnum | Prisma.EmailLogScalarFieldEnum[];
};
export type EmailLogFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmailLogSelect<ExtArgs> | null;
    omit?: Prisma.EmailLogOmit<ExtArgs> | null;
    where?: Prisma.EmailLogWhereInput;
    orderBy?: Prisma.EmailLogOrderByWithRelationInput | Prisma.EmailLogOrderByWithRelationInput[];
    cursor?: Prisma.EmailLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmailLogScalarFieldEnum | Prisma.EmailLogScalarFieldEnum[];
};
export type EmailLogFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmailLogSelect<ExtArgs> | null;
    omit?: Prisma.EmailLogOmit<ExtArgs> | null;
    where?: Prisma.EmailLogWhereInput;
    orderBy?: Prisma.EmailLogOrderByWithRelationInput | Prisma.EmailLogOrderByWithRelationInput[];
    cursor?: Prisma.EmailLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmailLogScalarFieldEnum | Prisma.EmailLogScalarFieldEnum[];
};
export type EmailLogCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmailLogSelect<ExtArgs> | null;
    omit?: Prisma.EmailLogOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EmailLogCreateInput, Prisma.EmailLogUncheckedCreateInput>;
};
export type EmailLogCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.EmailLogCreateManyInput | Prisma.EmailLogCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EmailLogUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmailLogSelect<ExtArgs> | null;
    omit?: Prisma.EmailLogOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EmailLogUpdateInput, Prisma.EmailLogUncheckedUpdateInput>;
    where: Prisma.EmailLogWhereUniqueInput;
};
export type EmailLogUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.EmailLogUpdateManyMutationInput, Prisma.EmailLogUncheckedUpdateManyInput>;
    where?: Prisma.EmailLogWhereInput;
    limit?: number;
};
export type EmailLogUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmailLogSelect<ExtArgs> | null;
    omit?: Prisma.EmailLogOmit<ExtArgs> | null;
    where: Prisma.EmailLogWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmailLogCreateInput, Prisma.EmailLogUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.EmailLogUpdateInput, Prisma.EmailLogUncheckedUpdateInput>;
};
export type EmailLogDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmailLogSelect<ExtArgs> | null;
    omit?: Prisma.EmailLogOmit<ExtArgs> | null;
    where: Prisma.EmailLogWhereUniqueInput;
};
export type EmailLogDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmailLogWhereInput;
    limit?: number;
};
export type EmailLogDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmailLogSelect<ExtArgs> | null;
    omit?: Prisma.EmailLogOmit<ExtArgs> | null;
};
