import { registry } from "@web/core/registry"
import { Component, onWillStart, useRef, onMounted, useState} from "@odoo/owl"
import { loadJS } from "@web/core/assets"
import { ChartRenderer } from "./chart_renderer/chart_renderer"
import { KpiCard } from "./kpi_card/kpi_card"
import { useService } from "@web/core/utils/hooks"
export class OwlSalesDashboard extends Component {
    setup() {
        this.state = useState({
            quotations:{},
            period: 90

        })
        this.orm = useService("orm")

        onWillStart (async ()=>{
            await this.getQuotations()
        })
    }

    async getQuotations(){
        const data = await this.orm.searchCount("sale.order", [['state', 'in', ['sent', 'draft']]])
        this.state.quotations.value = data
    }
    onChangePeriod(){
        console.log(this.state.period)
    }
}

OwlSalesDashboard.template = "owl.OwlSalesDashboard"
OwlSalesDashboard.components = {
    KpiCard, ChartRenderer
}
registry.category("actions").add("owl.sales_dashboard", OwlSalesDashboard)