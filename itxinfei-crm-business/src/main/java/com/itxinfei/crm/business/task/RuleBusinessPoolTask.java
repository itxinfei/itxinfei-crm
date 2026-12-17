package com.itxinfei.crm.business.task;

import com.itxinfei.crm.business.domain.TbBusiness;
import com.itxinfei.crm.business.service.ITbBusinessService;
import com.itxinfei.crm.clues.domain.TbClue;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component("ruleBusinessPoolTask")
public class RuleBusinessPoolTask {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(RuleBusinessPoolTask.class);

    @Autowired
    private ITbBusinessService businessService;

    //线程池回收回调
    public void recovery(String id)
    {
        TbBusiness business= businessService.selectTbBusinessById(Long.valueOf(id));
        if(business!=null){
            businessService.updateStatus(business.getId(),
                    TbBusiness.StatusType.RECOVERY.getValue());
        }
        log.info("-------------recovery" + business);
    }


    //线索池告警回调
    public void warn(String id){
        TbBusiness business= businessService.selectTbBusinessById(Long.valueOf(id));
        if(business!=null){
//            tbClue.setStatus("3");
//            tbClueService.updateTbClue(tbClue);
        }
        log.info("-------------warn----" + business);
    }
}
