import { registry } from "@web/core/registry"
import { Component, onWillStart, useRef, onMounted, useState} from "@odoo/owl"
const { DateTime } = luxon;
import { ChartRenderer } from "./chart_renderer/chart_renderer"
import { KpiCard } from "./kpi_card/kpi_card"
import { useService } from "@web/core/utils/hooks"
export class OwlSalesDashboard extends Component {
    setup() {
        this.state = useState({
            quotations:{},
            period: 0

        })
        this.orm = useService("orm")

        onWillStart (async ()=>{
            this.getDates()
            await this.getQuotations()
        })
    }
    async onChangePeriod(){
        console.log(this.state.period)
        this.getDates()
        await this.getQuotations()
    }

    async getQuotations(){
        let domain = [['state', 'in',['sent', 'draft']]]
        if(this.state.period > 0){
            domain.push(['date_order', '>', this.state.date])
        }
        const data = await this.orm.searchCount("sale.order", domain)
        this.state.quotations.value = data
    }

    getDates(){
        this.state.date = DateTime.now().minus({ days: this.state.period }).toISODate();
    }
    
}

OwlSalesDashboard.template = "owl.OwlSalesDashboard"
OwlSalesDashboard.components = {
    KpiCard, ChartRenderer
}
registry.category("actions").add("owl.sales_dashboard", OwlSalesDashboard)