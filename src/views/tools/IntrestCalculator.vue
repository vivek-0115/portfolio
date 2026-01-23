<template>
    <section class="border-ob mb-4">
        <div class="container mx-auto border-lr flex flex-col">

            <div class="border-ob py-10 md:py-12 px-6 md:px-8">
                <p class="py-2 text-sm" style="color: var(--primary-blue);">Tools / Interest Calculator</p>
                <div>
                    <h1 class="text-3xl font-medium">Interest Calculator</h1>
                    <p class="mt-2 text-slate-600">Calculates interest and generates summary or detailed reports.</p>
                </div>
            </div>

            <div class="px-8 py-4">

                <main>
                    <div class="grid gap-6 lg:grid-cols-2">
                        <!-- Inputs -->
                        <section class="w-md">
                            <h2 class="text-lg font-semibold">Inputs</h2>

                            <div class="mt-5 space-y-4">

                                <div class="flex gap-4 flex-row">
                                    <!-- Principal -->
                                    <div>
                                        <label for="principal" class="text-sm font-medium">Principal Amount</label>
                                        <input id="principal" name="principal" v-model.number="principal" type="number"
                                            min="0" class="mt-2 w-full border-all px-4 py-2.5 outline-none"
                                            placeholder="e.g. 10000" />
                                    </div>

                                    <!-- Rate -->
                                    <div class="mt-1">
                                        <div class="flex items-center justify-between gap-4">
                                            <label class="text-sm font-medium">IR (%)</label>

                                            <div class="flex items-center gap-4 text-sm">
                                                <label class="flex items-center gap-2 cursor-pointer" for="rateModeOne">
                                                    <input id="rateModeOne" type="radio" name="rateMode" :value="1"
                                                        v-model.number="rateMode" class="accent-emerald-600" />
                                                    One
                                                </label>

                                                <label class="flex items-center gap-2 cursor-pointer" for="rateModeTwo">
                                                    <input id="rateModeTwo" type="radio" name="rateMode" :value="2"
                                                        v-model.number="rateMode" class="accent-emerald-600" />
                                                    Two
                                                </label>
                                            </div>
                                        </div>

                                        <!-- One rate -->
                                        <input v-if="rateMode === 1" id="rate1-single" name="rate1"
                                            v-model.number="rates[0]" type="number" min="0" step="0.01"
                                            class="mt-2 w-full border-all px-4 py-2.5 outline-none"
                                            placeholder="e.g. 8" />

                                        <!-- Two rates -->
                                        <div v-else class="mt-2 grid grid-cols-1 md:grid-cols-2 gap-3">
                                            <input id="rate1-two" name="rate1" v-model.number="rates[0]" type="number"
                                                min="0" step="0.01" class="w-full border-all px-4 py-2.5 outline-none"
                                                placeholder="e.g. 8" />
                                            <input id="rate2-two" name="rate2" v-model.number="rates[1]" type="number"
                                                min="0" step="0.01" class="w-full border-all px-4 py-2.5 outline-none"
                                                placeholder="e.g. 10" />
                                        </div>
                                    </div>
                                </div>



                                <!-- Time -->
                                <div>
                                    <div class="flex items-center justify-between">
                                        <label class="text-sm font-medium">Time</label>

                                        <div class="flex items-center gap-3 text-sm">
                                            <label class="flex items-center gap-1 cursor-pointer"
                                                for="timeModeCalculate">
                                                <input id="timeModeCalculate" type="radio" name="timeMode"
                                                    value="calculate" v-model="timeMode" />
                                                Calculate
                                            </label>

                                            <label class="flex items-center gap-1 cursor-pointer" for="timeModeManual">
                                                <input id="timeModeManual" type="radio" name="timeMode" value="manual"
                                                    v-model="timeMode" />
                                                Manual
                                            </label>
                                        </div>
                                    </div>

                                    <!-- CALCULATE MODE -->
                                    <div v-if="timeMode === 'calculate'" class="mt-3 grid grid-cols-2 gap-4">
                                        <div>
                                            <label for="fromDate" class="text-xs font-medium text-gray-400">From</label>
                                            <input id="fromDate" name="fromDate" v-model="fromDate" type="date"
                                                class="mt-2 w-full border-all px-4 py-2.5 outline-none" />
                                        </div>

                                        <div>
                                            <label for="toDate" class="text-xs font-medium text-gray-400">To</label>
                                            <input id="toDate" name="toDate" v-model="toDate" type="date"
                                                class="mt-2 w-full border-all px-4 py-2.5 outline-none" />
                                        </div>

                                        <p class="col-span-2 text-xs text-gray-500 mt-1">
                                            Calculated Time: <span class="font-semibold">{{ timeText }}</span>
                                        </p>
                                    </div>

                                    <!-- MANUAL MODE -->
                                    <div v-else class="mt-3 grid grid-cols-3 gap-4">
                                        <div>
                                            <label for="manualYears"
                                                class="text-xs font-medium text-gray-400">Years</label>
                                            <input id="manualYears" name="manualYears" v-model.number="manualYears"
                                                type="number" min="0" placeholder="Year"
                                                class="mt-2 w-full border-all px-4 py-2.5 outline-none" />
                                        </div>

                                        <div>
                                            <label for="manualMonths"
                                                class="text-xs font-medium text-gray-400">Months</label>
                                            <input id="manualMonths" name="manualMonths" v-model.number="manualMonths"
                                                type="number" min="0" placeholder="Month"
                                                class="mt-2 w-full border-all px-4 py-2.5 outline-none" />
                                        </div>

                                        <div>
                                            <label for="manualDays"
                                                class="text-xs font-medium text-gray-400">Days</label>
                                            <input id="manualDays" name="manualDays" v-model.number="manualDays"
                                                type="number" min="0" placeholder="Day"
                                                class="mt-2 w-full border-all px-4 py-2.5 outline-none" />
                                        </div>

                                        <p class="col-span-3 text-xs text-gray-500 mt-1">
                                            Total Time: <span class="font-semibold">{{ timeText }}</span>
                                        </p>
                                    </div>
                                </div>


                                <!-- Type -->
                                <div>
                                    <label class="text-sm font-medium">Interest Type</label>
                                    <select v-model="type" class="mt-2 w-full border-all px-4 py-2.5 outline-none">
                                        <option value="simple">Simple Interest</option>
                                        <option value="compound" disabled="true">Compound Interest</option>
                                    </select>
                                </div>

                                <!-- Compound Frequency -->
                                <div v-if="type === 'compound'">
                                    <label class="text-sm font-medium">Compounding Frequency</label>
                                    <select v-model.number="compoundFreq"
                                        class="mt-2 w-full border-all px-4 py-2.5 outline-none">
                                        <option :value="1">Yearly</option>
                                        <option :value="4">Quarterly</option>
                                        <option :value="12">Monthly</option>
                                        <option :value="365">Daily</option>
                                    </select>
                                </div>

                                <!-- Validation Message -->
                                <p v-if="hasInvalidValues" class="mt-6 text-sm text-rose-600">
                                    Please enter positive values for principal, rate, and time.
                                </p>

                                <!-- Buttons -->
                                <div class="flex gap-3 pt-2">
                                    <button @click="reset" class="w-full border-all px-4 py-2.5 text-sm font-medium">
                                        Reset
                                    </button>

                                    <button v-if="calculationId" @click="generatePdf"
                                        :disabled="pdfLoading || hasInvalidValues"
                                        class="w-full border-all px-4 py-2.5 text-sm font-medium">
                                        <span>Generate PDF</span>
                                    </button>

                                    <button v-else @click="Calculate"
                                        class="w-full border-all px-4 py-2.5 text-sm font-medium">
                                        <span>Calculate</span>
                                    </button>
                                </div>
                            </div>
                        </section>

                        <!-- Results -->
                        <section class="">
                            <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                <h2 class="text-lg font-semibold">Results</h2>

                                <div class="flex items-center gap-2">
                                    <button @click="viewMode = 'summary'" :class="[
                                        'px-4 py-2 text-sm font-medium border-all transition',
                                        viewMode === 'summary'
                                            ? 'dark:bg-gray-500 bg-gray-300'
                                            : 'hover:bg-gray-400'
                                    ]">
                                        Summary
                                    </button>
                                    <button @click="viewMode = 'detailed'" :class="[
                                        'px-4 py-2 text-sm font-medium border-all transition',
                                        viewMode === 'detailed'
                                            ? 'dark:bg-gray-500 bg-gray-300'
                                            : 'hover:bg-gray-400'
                                    ]">
                                        Detailed
                                    </button>
                                </div>
                            </div>

                            <!-- Summary -->
                            <div v-if="viewMode === 'summary'">
                                <div v-if="interestList.details" v-for="detail in interestList.details">
                                    <p class="mt-4 text-xs text-gray-500 font-semibold"> At {{ detail.ir }}%</p>
                                    <div class="mt-2 grid gap-4 sm:grid-cols-3">
                                        <div class="border-all p-4">
                                            <p class="text-xs font-medium text-slate-500">Principal</p>
                                            <p class="mt-2 text-lg font-semibold">{{ detail.principal }}</p>
                                        </div>
                                        <div class="border-all p-4">
                                            <p class="text-xs font-medium text-slate-500">Interest Earned</p>
                                            <p class="mt-2 text-lg font-semibold">{{ detail.interest }}</p>
                                        </div>

                                        <div class="border-all p-4">
                                            <p class="text-xs font-medium text-slate-500">Total Amount</p>
                                            <p class="mt-2 text-lg font-semibold">{{ detail.total_payable }}</p>
                                        </div>
                                    </div>
                                </div>
                                <div v-else class="mt-6 bg-gray-200 p-6">
                                    <p class=" font-serif text-center">
                                        Currently No Data Available.
                                    </p>
                                </div>
                            </div>

                            <!-- Detailed -->
                            <div v-else class="mt-6">
                                <div class="border-all p-4">
                                    <p class="text-sm font-semibold">Preview</p>
                                    <iframe :src="pdfUrl" class="w-full h-[550px] mt-4 border-all"></iframe>
                                    <div class="mt-4 space-y-2">
                                        {{ apiError }}
                                    </div>
                                </div>

                                <div class="mt-4 flex flex-col gap-3 sm:flex-row">
                                    <button v-if="pdfReady" @click="downloadPdf"
                                        class="w-full border-all px-4 py-2.5 text-sm font-medium">
                                        Download PDF
                                    </button>
                                </div>

                                <p v-if="toast" class="mt-3 text-sm text-slate-600">{{ toast }}</p>
                            </div>
                        </section>
                    </div>

                    <!-- API Note -->
                    <section class="mt-8 border-all border-dashed border-slate-300 p-6">
                        <h3 class="text-sm font-semibold text-slate-900">FastAPI Integration (Optional)</h3>
                        <p class="mt-1 text-sm text-slate-600">
                            You can connect this page to your FastAPI backend by sending the input values to an API
                            endpoint
                            like
                            <span class="font-mono text-slate-900">/calculate</span> and returning the summary + report.
                        </p>
                    </section>
                </main>

            </div>

        </div>
    </section>
</template>

<script setup>
import { computed, ref, watch, onBeforeUnmount } from "vue";

// --------------------
// state
// --------------------
const principal = ref(null);
const rateMode = ref(1);
const rates = ref([null, null]);

const type = ref("simple");
const compoundFreq = ref(12);

const viewMode = ref("summary");
const toast = ref("");

// time
const timeMode = ref("calculate");
const fromDate = ref("");
const toDate = ref("");
const manualYears = ref(null);
const manualMonths = ref(null);
const manualDays = ref(null);

const timeYears = ref(0);
const timeMonths = ref(0);
const timeDays = ref(0);
const timeText = ref("0 Years 0 Months 0 Days");
const interestList = ref({})

// API Calculation
const apiLoading = ref(false);
const apiError = ref("");
const calculationId = ref("");

// PDF
const pdfLoading = ref(false);
const pdfError = ref("");
const pdfUrl = ref("");
const pdfReady = ref(false);

// debounce
let debounceTimer = null;
function debounce(fn, delay = 700) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(fn, delay);
}

const time = computed(() => {
    return (
        (Number(timeYears.value) || 0) +
        (Number(timeMonths.value) || 0) / 12 +
        (Number(timeDays.value) || 0) / 365
    );
});

const updateTimeText = () => {
    timeText.value = `${timeYears.value} Years ${timeMonths.value} Months ${timeDays.value} Days`;
};

const updateManualTime = () => {
    timeYears.value = Number(manualYears.value) || 0;
    timeMonths.value = Number(manualMonths.value) || 0;
    timeDays.value = Number(manualDays.value) || 0;
    updateTimeText();
};

const updateCalculatedTime = () => {
    if (!fromDate.value || !toDate.value) {
        timeYears.value = 0;
        timeMonths.value = 0;
        timeDays.value = 0;
        updateTimeText();
        return;
    }

    const start = new Date(fromDate.value);
    const end = new Date(toDate.value);

    if (end <= start) {
        timeYears.value = 0;
        timeMonths.value = 0;
        timeDays.value = 0;
        updateTimeText();
        return;
    }

    let y = end.getFullYear() - start.getFullYear();
    let m = end.getMonth() - start.getMonth();
    let d = end.getDate() - start.getDate();

    if (d < 0) {
        m -= 1;
        const prevMonthLastDay = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
        d += prevMonthLastDay;
    }

    if (m < 0) {
        y -= 1;
        m += 12;
    }

    timeYears.value = y;
    timeMonths.value = m;
    timeDays.value = d;
    updateTimeText();
};

const hasInvalidValues = computed(() => {
    const P = Number(principal.value);
    const T = Number(time.value);
    if (P <= 0 || T <= 0) return true;

    const activeRates = rateMode.value === 1
        ? [rates.value[0]]
        : [rates.value[0], rates.value[1]];

    return activeRates.some((r) => Number(r) <= 0);
});

const reportPayload = computed(() => {
    const activeRates =
        rateMode.value === 1
            ? [Number(rates.value[0])]
            : [Number(rates.value[0]), Number(rates.value[1])];

    return {
        principal: Number(principal.value),
        rates: activeRates,
        type: type.value,
        compounding_frequency: type.value === "compound" ? Number(compoundFreq.value) : null,

        time_mode: timeMode.value,
        from_date: timeMode.value === "calculate" ? fromDate.value : null,
        to_date: timeMode.value === "calculate" ? toDate.value : null,

        duration: {
            years: Number(timeYears.value) || 0,
            months: Number(timeMonths.value) || 0,
            days: Number(timeDays.value) || 0,
        },
    };
});

async function Calculate() {
    if (hasInvalidValues.value) return;

    apiLoading.value = true;
    apiError.value = "";

    try {
        const res = await fetch('https://portengine.vercel.app/api/calculate-interest', {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(reportPayload.value),
        });

        if (!res.ok) throw new Error(await res.text());

        const data = await res.json();

        calculationId.value = data.calculationId;
        interestList.value = data.interest_list

        // When inputs change -> invalidate old pdf
        pdfReady.value = false;
        pdfError.value = "";
        if (pdfUrl.value) {
            URL.revokeObjectURL(pdfUrl.value);
            pdfUrl.value = "";
        }
    } catch (err) {
        apiError.value = err?.message || "Calculation API failed";
        calculationId.value = "";
    } finally {
        apiLoading.value = false;
    }
}

watch(
    [
        principal, rates, rateMode,
        type, compoundFreq,
        timeMode, fromDate, toDate,
        manualYears, manualMonths, manualDays
    ],
    () => {
        if (hasInvalidValues.value) {
            calculationId.value = "";
            apiError.value = "";
            return;
        }
        debounce(() => calculationId.value = "", 700);
    },
    { deep: true }
);

async function generatePdf() {

    if (!calculationId.value) {
        toast.value = "No calculationId found. Enter valid data.";
        setTimeout(() => (toast.value = ""), 2000);
        return;
    }

    viewMode.value = "detailed";

    pdfLoading.value = true;
    pdfError.value = "";
    pdfReady.value = false;

    if (pdfUrl.value) {
        URL.revokeObjectURL(pdfUrl.value);
        pdfUrl.value = "";
    }

    try {
        const res = await fetch('https://portengine.vercel.app/api/interest-report', {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ calculationId: calculationId.value }),
        });

        if (!res.ok) throw new Error(await res.text());

        const blob = await res.blob();
        if (!blob.type.includes("pdf")) throw new Error("Server did not return PDF");

        pdfUrl.value = URL.createObjectURL(blob);
        pdfReady.value = true;

        toast.value = "PDF generated successfully.";
        setTimeout(() => (toast.value = ""), 2000);
    } catch (err) {
        pdfError.value = err?.message || "PDF generation failed";
    } finally {
        pdfLoading.value = false;
    }
}

function downloadPdf() {
    if (!pdfUrl.value) return;
    const a = document.createElement("a");
    a.href = pdfUrl.value;
    a.download = "interest_report.pdf";
    a.click();
}

onBeforeUnmount(() => {
    if (pdfUrl.value) URL.revokeObjectURL(pdfUrl.value);
});

function reset() {
    principal.value = null;
    rates.value = [null, null];
    rateMode.value = 1;

    type.value = "simple";
    compoundFreq.value = 12;

    timeMode.value = "calculate";
    fromDate.value = "";
    toDate.value = "";

    manualYears.value = null;
    manualMonths.value = null;
    manualDays.value = null;

    timeYears.value = 0;
    timeMonths.value = 0;
    timeDays.value = 0;
    timeText.value = "0 Years 0 Months 0 Days";

    calculationId.value = "";
    apiError.value = "";
    pdfError.value = "";
    pdfReady.value = false;

    if (pdfUrl.value) {
        URL.revokeObjectURL(pdfUrl.value);
        pdfUrl.value = "";
    }

    viewMode.value = "summary";
    toast.value = "";
}

watch([timeMode, manualYears, manualMonths, manualDays], () => {
    if (timeMode.value === "manual") updateManualTime();
});

watch([timeMode, fromDate, toDate], () => {
    if (timeMode.value === "calculate") updateCalculatedTime();
});

watch(rateMode, (mode) => {
    if (mode === 1) rates.value[1] = null;
});

// helpers
function formatMoney(value) {
    const num = Number(value) || 0;
    return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
    }).format(num);
}
</script>
