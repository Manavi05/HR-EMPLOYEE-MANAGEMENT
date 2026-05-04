using UserService from '../../srv/service';

// ─── USER ANALYTICS - KPI + CHART CARDS ─────────────────────────────────────

annotate UserService.UserAnalytics with @(

    UI.Chart #userTrendChart: {
        $Type           : 'UI.ChartDefinitionType',
        ChartType       : #Bar,
        Title           : 'Users by Department',
        Dimensions      : [department],
        DynamicMeasures : ['@Analytics.AggregatedProperty#totalUsers']
    },

    UI.Chart #userByStatusChart: {
        $Type           : 'UI.ChartDefinitionType',
        ChartType       : #Donut,
        Title           : 'Active vs Inactive Users',
        Dimensions      : [is_active],
        DynamicMeasures : ['@Analytics.AggregatedProperty#totalUsers']
    },

    UI.PresentationVariant #userByDept: {
        SortOrder      : [{ Property: userCount, Descending: true }],
        Visualizations : ['@UI.Chart#userTrendChart']
    },

    UI.PresentationVariant #userByStatus: {
        SortOrder      : [{ Property: userCount, Descending: true }],
        Visualizations : ['@UI.Chart#userByStatusChart']
    },

    UI.SelectionVariant #allUsers: {
        Title         : 'All Users',
        SelectOptions : []
    },

    UI.KPIDetail #kpiTotalUsers: {
        $Type      : 'UI.KPIType',
        DataPoint  : {
            Value : userCount,
            Title : 'Total Users',
            CriticalityCalculation: {
                ImprovementDirection   : #Maximize,
                ToleranceRangeLowValue : 10,
                DeviationRangeLowValue : 5
            }
        },
        Detail: {
            DefaultPresentationVariant: ![@UI.PresentationVariant#userByDept]
        },
        SelectionVariant: ![@UI.SelectionVariant#allUsers]
    }
);

// ─── GENDER ANALYTICS - CHART CARDS ─────────────────────────────────────────

annotate UserService.GenderAnalytics with @(

    UI.Chart #genderPieChart: {
        $Type           : 'UI.ChartDefinitionType',
        ChartType       : #Donut,
        Title           : 'Gender Distribution',
        Dimensions      : [gender],
        DynamicMeasures : ['@Analytics.AggregatedProperty#totalByGender']
    },

    UI.Chart #genderByDeptChart: {
        $Type           : 'UI.ChartDefinitionType',
        ChartType       : #Bar,
        Title           : 'Gender by Department',
        Dimensions      : [gender, department],
        DynamicMeasures : ['@Analytics.AggregatedProperty#totalByGender']
    },

    UI.PresentationVariant #genderPV: {
        SortOrder      : [{ Property: genderCount, Descending: true }],
        Visualizations : ['@UI.Chart#genderPieChart']
    },

    UI.PresentationVariant #genderByDeptPV: {
        SortOrder      : [{ Property: genderCount, Descending: true }],
        Visualizations : ['@UI.Chart#genderByDeptChart']
    },

    UI.SelectionVariant #allGender: {
        Title         : 'All',
        SelectOptions : []
    }
);

// ─── USERS - LIST CARD ONLY (no HeaderInfo, no Facets, no LineItem) ──────────

annotate UserService.Users with @(

    UI.LineItem #ovpUserList: [
        { $Type: 'UI.DataField', Value: fullName,           Label: 'Full Name' },
        { $Type: 'UI.DataField', Value: role_id.name,       Label: 'Role' },
        { $Type: 'UI.DataField', Value: department_id.name, Label: 'Department' },
        { $Type: 'UI.DataField', Value: is_active,          Label: 'Active' },
        { $Type: 'UI.DataField', Value: hire_date,          Label: 'Hire Date' }
    ]
);